#!/usr/bin/env python3
"""Pack Nano Banana hero plates into zero-CORS JS data URIs with depth maps and morph points.

Usage:
    python3 tools/build_cinema_data.py \
        --ch1 path/to/ch1.jpg \
        --ch2 path/to/ch2.jpg \
        --ch3 path/to/ch3.jpg \
        --ch4 path/to/ch4.jpg \
        --ch5 path/to/ch5.jpg \
        --ch6 path/to/ch6.jpg \
        --ch7 path/to/ch7.jpg
"""

from __future__ import annotations

import argparse
import base64
import io
import json
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image
from scipy import ndimage

TARGET_W = 720
TARGET_H = 776
DEPTH_W = 256
DEPTH_H = 276
NUM_POINTS = 450
BG_RGB = np.array([5.0, 6.0, 11.0], dtype=np.float32)  # #05060b

DEFAULT_OUT = Path(__file__).resolve().parent.parent / "assets" / "cinema-data.js"


def center_crop_resize(img: Image.Image, target_w: int, target_h: int) -> Image.Image:
    """Center-crop image to exact aspect ratio and resize with LANCZOS."""
    rgb = img.convert("RGB")
    src_w, src_h = rgb.size
    target_ratio = target_w / target_h
    src_ratio = src_w / src_h

    if src_ratio > target_ratio:
        new_w = max(1, int(round(src_h * target_ratio)))
        left = (src_w - new_w) // 2
        box = (left, 0, left + new_w, src_h)
    elif src_ratio < target_ratio:
        new_h = max(1, int(round(src_w / target_ratio)))
        top = (src_h - new_h) // 2
        box = (0, top, src_w, top + new_h)
    else:
        box = (0, 0, src_w, src_h)

    return rgb.crop(box).resize((target_w, target_h), Image.Resampling.LANCZOS)


def apply_edge_vignette(img: Image.Image) -> Image.Image:
    """Softly fade borders into #05060b to melt seamlessly into the 9:16 stage."""
    arr = np.asarray(img, dtype=np.float32)
    h, w, _ = arr.shape

    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx = (xx / max(1, w - 1)) * 2.0 - 1.0
    ny = (yy / max(1, h - 1)) * 2.0 - 1.0

    # Subtle radial falloff + gentle top/bottom edge melt for HUD & timeline legibility
    radial = np.sqrt((nx * 0.96) ** 2 + (ny * 0.94) ** 2)
    rad_mask = np.clip((radial - 0.78) / 0.62, 0.0, 1.0)
    rad_mask = rad_mask * rad_mask * (3.0 - 2.0 * rad_mask)

    top_fade = np.clip((0.14 - (yy / max(1, h - 1))) / 0.14, 0.0, 1.0) ** 1.8 * 0.42
    bot_fade = np.clip(((yy / max(1, h - 1)) - 0.84) / 0.16, 0.0, 1.0) ** 1.6 * 0.62

    blend = np.clip(np.maximum(rad_mask * 0.68, np.maximum(top_fade, bot_fade)), 0.0, 1.0)
    out = arr * (1.0 - blend[..., None]) + BG_RGB * blend[..., None]
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), mode="RGB")


def build_depth_map(cropped_rgb: Image.Image, depth_w: int = DEPTH_W, depth_h: int = DEPTH_H) -> Image.Image:
    """Generate a smooth grayscale parallax depth map (bright = near, dark = far)."""
    small = cropped_rgb.resize((depth_w, depth_h), Image.Resampling.LANCZOS)
    arr = np.asarray(small, dtype=np.float32) / 255.0
    lum = 0.2126 * arr[..., 0] + 0.7152 * arr[..., 1] + 0.0722 * arr[..., 2]

    # Vertical perspective prior: lower frame tends closer (ground/manger/flowers), upper frame farther (sky)
    y_norm = np.linspace(0.0, 1.0, depth_h, dtype=np.float32)[:, None]
    x_norm = np.linspace(-1.0, 1.0, depth_w, dtype=np.float32)[None, :]
    y_prior = np.power(y_norm, 1.15)

    # Subtle central focal emphasis (keeps angels, stars, lanterns, and manger slightly forward)
    focal = np.exp(-((x_norm * 1.15) ** 2 + ((y_norm - 0.56) * 2.1) ** 2) * 0.85)

    # Luminance emphasis + Sobel detail edge preservation
    lum_broad = ndimage.gaussian_filter(lum, sigma=7.5)
    lum_mid = ndimage.gaussian_filter(lum, sigma=2.2)
    gx = ndimage.sobel(lum_mid, axis=1)
    gy = ndimage.sobel(lum_mid, axis=0)
    edge = np.hypot(gx, gy)
    edge_p95 = float(np.percentile(edge, 95)) or 1.0
    edge = np.clip(edge / edge_p95, 0.0, 1.0)
    edge_soft = ndimage.gaussian_filter(edge, sigma=1.4)

    depth = (
        0.40 * y_prior
        + 0.34 * lum_broad
        + 0.14 * lum_mid
        + 0.10 * edge_soft
        + 0.08 * focal
    )
    depth = ndimage.gaussian_filter(depth, sigma=3.2)

    lo = float(np.percentile(depth, 2.0))
    hi = float(np.percentile(depth, 98.0))
    span = max(1e-5, hi - lo)
    depth_norm = np.clip((depth - lo) / span, 0.0, 1.0)
    return Image.fromarray(np.round(depth_norm * 255.0).astype(np.uint8), mode="L")


def sample_morph_points(
    cropped_rgb: Image.Image,
    num_points: int = NUM_POINTS,
    seed: int = 1225,
) -> list[list[float]]:
    """Sample bright highlight/petal pixels as [nx, ny, r, g, b] (nx/ny in [-1,1], Y-up; rgb in [0,1])."""
    sw, sh = 180, 194
    small = cropped_rgb.resize((sw, sh), Image.Resampling.LANCZOS)
    arr = np.asarray(small, dtype=np.float32) / 255.0

    lum = 0.2126 * arr[..., 0] + 0.7152 * arr[..., 1] + 0.0722 * arr[..., 2]
    max_c = np.max(arr, axis=2)
    min_c = np.min(arr, axis=2)
    sat = (max_c - min_c) / np.maximum(max_c, 0.05)

    gx = ndimage.sobel(lum, axis=1)
    gy = ndimage.sobel(lum, axis=0)
    edge = np.hypot(gx, gy)
    edge_norm = edge / (float(np.percentile(edge, 96)) or 1.0)

    weights = np.power(np.clip(lum, 0.0, 1.0), 2.1) + 0.32 * sat * lum + 0.22 * np.clip(edge_norm, 0.0, 1.0) * (lum + 0.1)
    # Softly exclude extreme outer 2% border pixels
    weights[:4, :] *= 0.05
    weights[-4:, :] *= 0.05
    weights[:, :4] *= 0.05
    weights[:, -4:] *= 0.05

    flat = weights.ravel().astype(np.float64)
    total = float(flat.sum())
    if total <= 1e-12:
        probs = np.full(flat.shape, 1.0 / flat.size, dtype=np.float64)
    else:
        probs = flat / total
        probs /= float(probs.sum())

    rng = np.random.default_rng(seed)
    count = min(num_points, flat.size)
    chosen = rng.choice(flat.size, size=count, replace=False, p=probs)

    pts: list[list[float]] = []
    for idx in chosen:
        y, x = divmod(int(idx), sw)
        nx = (x / (sw - 1)) * 2.0 - 1.0
        ny = 1.0 - (y / (sh - 1)) * 2.0  # WebGL Y-up
        r, g, b = arr[y, x]
        pts.append([round(float(nx), 4), round(float(ny), 4), round(float(r), 3), round(float(g), 3), round(float(b), 3)])
    return pts


def encode_jpeg_data_uri(img: Image.Image, quality: int) -> str:
    """Encode a PIL image as a compact JPEG base64 data URI."""
    buf = io.BytesIO()
    img.save(buf, format="JPEG", quality=quality, optimize=True)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/jpeg;base64,{b64}"


def process_plate(path: Path, chapter_key: str, seed_offset: int, img_quality: int, depth_quality: int) -> dict[str, Any]:
    with Image.open(path) as raw:
        cropped = center_crop_resize(raw, TARGET_W, TARGET_H)
    vignetted = apply_edge_vignette(cropped)
    depth_img = build_depth_map(cropped)
    pts = sample_morph_points(cropped, NUM_POINTS, seed=1225 + seed_offset)

    img_uri = encode_jpeg_data_uri(vignetted, quality=img_quality)
    depth_uri = encode_jpeg_data_uri(depth_img, quality=depth_quality)
    print(
        f"  {chapter_key}: src={path.name} | img={len(img_uri):,}B (q{img_quality}) | "
        f"depth={len(depth_uri):,}B (q{depth_quality}) | pts={len(pts)}"
    )
    return {"img": img_uri, "depth": depth_uri, "pts": pts}


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Build assets/cinema-data.js from Nano Banana hero plates.")
    for idx in range(1, 8):
        parser.add_argument(f"--ch{idx}", type=Path, default=None, help=f"Path to Chapter {idx} image")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT, help="Output JS file path")
    parser.add_argument("--img-quality", type=int, default=81, help="JPEG quality for hero plates (default: 81)")
    parser.add_argument("--depth-quality", type=int, default=70, help="JPEG quality for depth maps (default: 70)")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    data: dict[str, Any] = {}

    for idx in range(1, 8):
        key = f"ch{idx}"
        img_path = getattr(args, key)
        if img_path is None:
            continue
        if not img_path.is_file():
            raise FileNotFoundError(f"Missing image for --{key}: {img_path}")
        data[key] = process_plate(img_path, key, idx * 97, args.img_quality, args.depth_quality)

    args.out.parent.mkdir(parents=True, exist_ok=True)
    if not data:
        payload = "window.__NATIVITY_CINEMA__ = window.__NATIVITY_CINEMA__ || {};\n"
    else:
        payload = "window.__NATIVITY_CINEMA__ = " + json.dumps(data, separators=(",", ":")) + ";\n"

    args.out.write_text(payload, encoding="utf-8")
    size_bytes = args.out.stat().st_size
    print(f"Wrote {args.out} ({size_bytes:,} bytes / {size_bytes / 1024:.1f} KiB, {len(data)} chapter(s))")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
