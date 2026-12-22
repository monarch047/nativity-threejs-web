#!/usr/bin/env python3
"""Generate 2x-supersampled painterly/vector Nativity plates (PyCairo + NumPy + SciPy + Pillow),
Sobel-sampled 4,500-dot feathered Archangel Gabriel stipple cloud, and pack into a
zero-CORS classic JS module (`assets/art-data.js`) for both `file://` and Vercel.
"""

from __future__ import annotations

import base64
import io
import json
import math
from pathlib import Path

import cairo
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, sobel

OUT_DIR = Path(__file__).resolve().parent.parent / "assets"
RAW_DIR = OUT_DIR / "raw"


def _surface_to_pil(surface: cairo.ImageSurface) -> Image.Image:
    buf = np.frombuffer(surface.get_data(), dtype=np.uint8).reshape(
        (surface.get_height(), surface.get_width(), 4)
    ).copy()
    # Cairo ARGB32 (little-endian BGRA) -> RGBA
    rgba = buf[..., [2, 1, 0, 3]]
    return Image.fromarray(rgba, mode="RGBA")


def _add_rim_and_glow(
    img: Image.Image,
    rim_rgb=(255, 214, 130),
    dx=0,
    dy=4,
    glow_sigma=6.0,
    rim_strength=1.15,
    point_light: tuple[float, float] | None = None,
    point_strength: float = 0.0,
    point_radius: float = 0.35,
) -> Image.Image:
    """Create luminous directional or point-source golden rimlight along silhouette contours."""
    arr = np.asarray(img, dtype=np.float32) / 255.0
    h, w = arr.shape[:2]
    a = arr[..., 3]
    # Un-premultiply color carefully for clean compositing
    rgb = np.where(a[..., None] > 1e-3, arr[..., :3] / np.maximum(a[..., None], 1e-3), 0.0)

    shifted = np.roll(np.roll(a, dy, axis=0), dx, axis=1)
    edge = np.clip(a - shifted, 0.0, 1.0)
    edge_soft = gaussian_filter(edge, sigma=glow_sigma * 0.42)
    halo = gaussian_filter(a, sigma=glow_sigma * 1.45) * 0.30

    # Optional point-light radial inner-edge rimlight (e.g., light rising from the manger crib)
    p_rim = np.zeros_like(a)
    if point_light is not None and point_strength > 0.0:
        px, py = point_light
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
        vx = xx - px * w
        vy = yy - py * h
        dist = np.hypot(vx, vy) / max(w, h)
        falloff = np.exp(-((dist / max(0.05, point_radius)) ** 2))
        grad_x = sobel(a, axis=1)
        grad_y = sobel(a, axis=0)
        gn = np.hypot(grad_x, grad_y) + 1e-6
        # Negative dot because gradient points inward into alpha=1
        nx, ny = -grad_x / gn, -grad_y / gn
        ld = np.hypot(vx, vy) + 1e-6
        facing = np.clip((-vx / ld) * nx + (-vy / ld) * ny, 0.0, 1.0)
        # Edge magnitude localized near boundary
        edge_band = np.clip(gaussian_filter(np.abs(a - gaussian_filter(a, sigma=2.2)), sigma=1.2) * 3.2, 0.0, 1.0)
        p_rim = edge_band * facing * falloff * point_strength

    out = np.zeros_like(arr)
    for ch in range(3):
        c = rim_rgb[ch] / 255.0
        rim_term = edge_soft * rim_strength * 1.25 + p_rim * 1.35
        out[..., ch] = rgb[..., ch] * a + c * (rim_term + halo * (1.0 - a) * 0.72)
    out[..., 3] = np.clip(a + halo * 0.58 + edge_soft * 0.65 + p_rim * 0.55, 0.0, 1.0)
    return Image.fromarray((np.clip(out, 0.0, 1.0) * 255.0).astype(np.uint8), mode="RGBA")


def _downsample(img: Image.Image, target_w: int, target_h: int) -> Image.Image:
    return img.resize((target_w, target_h), Image.Resampling.LANCZOS)


def make_sky_nebula() -> Image.Image:
    """Rich 1024x1024 seamless Milky Way night sky with dusty indigo, sapphire & subtle amber rift."""
    S = 1024
    rng = np.random.default_rng(1225)
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32) / S

    def fbm_layer(sigmas_weights):
        acc = np.zeros((S, S), dtype=np.float32)
        for sig, w in sigmas_weights:
            n = gaussian_filter(rng.standard_normal((S, S)).astype(np.float32), sigma=sig, mode="wrap")
            n = (n - n.min()) / max(1e-6, n.max() - n.min())
            acc += n * w
        return acc / sum(w for _, w in sigmas_weights)

    clouds = fbm_layer([(96, 0.44), (44, 0.30), (18, 0.16), (7, 0.10)])
    dust = fbm_layer([(55, 0.52), (22, 0.30), (8, 0.18)])

    # Sweeping diagonal Milky Way band
    band = np.exp(-(((yy - (0.36 + 0.22 * (xx - 0.5))) / 0.17) ** 2))
    mw = band * np.clip((clouds - 0.34) * 2.0, 0.0, 1.0)
    rift = np.clip((dust - 0.50) * 2.3, 0.0, 0.68) * band
    horizon_warm = np.clip((yy - 0.68) / 0.32, 0.0, 1.0) ** 1.6

    r = 0.014 + 0.042 * (yy ** 1.45) + mw * 0.19 + rift * 0.12 + horizon_warm * 0.08
    g = 0.024 + 0.078 * (yy ** 1.38) + mw * 0.20 + rift * 0.06 + horizon_warm * 0.04
    b = 0.068 + 0.165 * (yy ** 1.25) + mw * 0.34 - rift * 0.04

    # Two tiers of micro-stars (subtle dust stars + brighter sapphire/gold pinpoints)
    p = rng.random((S, S))
    s1 = np.where(p > 0.9958, rng.uniform(0.25, 0.85, (S, S)), 0.0).astype(np.float32)
    s2 = np.where(p > 0.9993, rng.uniform(0.75, 1.0, (S, S)), 0.0).astype(np.float32)
    g1 = gaussian_filter(s1, sigma=0.9)
    g2 = gaussian_filter(s2, sigma=2.0)
    r += g1 * 0.88 + s1 * 0.55 + g2 * 1.15
    g += g1 * 0.88 + s1 * 0.55 + g2 * 1.05
    b += g1 * 1.00 + s1 * 0.68 + g2 * 0.95

    rgb = np.stack([np.clip(r, 0, 1), np.clip(g, 0, 1), np.clip(b, 0, 1)], axis=-1)
    return Image.fromarray((rgb * 255.0).astype(np.uint8), mode="RGB")


def make_angel() -> tuple[Image.Image, list[list[float]]]:
    """2x supersampled Archangel Gabriel with graceful layered feathered wings,
    soft translucent drapery (no clipped white blowout), curved blessing gesture,
    and 4,500 Sobel+luminance-sampled golden stipple particles.
    """
    S = 1024
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S)
    c = cairo.Context(surf)
    c.set_source_rgba(0, 0, 0, 0)
    c.paint()

    cx, cy = S * 0.5, S * 0.50

    # Radiant halo behind head (soft golden double ring)
    c.save()
    c.translate(cx, cy - 298)
    c.scale(1.0, 0.30)
    c.set_source_rgba(1.0, 0.86, 0.50, 0.55)
    c.set_line_width(24)
    c.arc(0, 0, 82, 0, math.tau)
    c.stroke()
    c.set_source_rgba(1.0, 0.95, 0.78, 0.92)
    c.set_line_width(6)
    c.arc(0, 0, 82, 0, math.tau)
    c.stroke()
    c.restore()

    # Sweeping multi-tiered archangel wings (curved upward loft + delicate downward primaries)
    for side in (-1, 1):
        c.save()
        c.translate(cx + side * 24, cy - 122)
        c.scale(side, 1)

        # Back luminous wing haze silhouette
        c.move_to(0, -10)
        c.curve_to(90, -165, 295, -248, 452, -138)
        c.curve_to(430, -32, 372, 62, 286, 134)
        c.curve_to(204, 202, 102, 214, 10, 146)
        c.close_path()
        wg = cairo.LinearGradient(0, -180, 440, 170)
        wg.add_color_stop_rgba(0.0, 0.98, 0.88, 0.62, 0.52)
        wg.add_color_stop_rgba(0.45, 0.95, 0.76, 0.40, 0.38)
        wg.add_color_stop_rgba(1.0, 0.90, 0.64, 0.28, 0.08)
        c.set_source(wg)
        c.fill()

        # Primary long flight feathers (15 curved tapered plumes)
        for k in range(15):
            u = k / 14.0
            rx = 16 + u * 185
            ry = -18 - math.sin(u * math.pi * 0.88) * 98
            tx = 115 + u * 338 + math.sin(u * 2.6) * 14
            ty = 198 - u * 320 - math.sin(u * math.pi) * 28
            alpha = 0.78 - u * 0.24
            fg = cairo.LinearGradient(rx, ry, tx, ty)
            fg.add_color_stop_rgba(0.0, 1.0, 0.93, 0.72, alpha)
            fg.add_color_stop_rgba(0.7, 0.96, 0.78, 0.44, alpha * 0.72)
            fg.add_color_stop_rgba(1.0, 1.0, 0.94, 0.78, alpha * 0.25)
            c.set_source(fg)
            c.move_to(rx, ry)
            c.curve_to(rx + 65, ry - 22, tx - 42, ty - 24, tx, ty)
            c.curve_to(tx - 24, ty + 18, rx + 58, ry + 26, rx, ry + 14)
            c.close_path()
            c.fill()

            # Fine glowing quill line for Sobel edge elegance
            c.set_source_rgba(1.0, 0.96, 0.82, 0.72)
            c.set_line_width(2.4)
            c.move_to(rx + 2, ry + 6)
            c.curve_to(rx + 56, ry - 4, tx - 28, ty - 8, tx, ty)
            c.stroke()

        # Secondary scalloped covert feathers hugging the upper arch
        for k in range(11):
            u = k / 10.0
            rx = 12 + u * 168
            ry = -22 - math.sin(u * math.pi * 0.92) * 86
            tx = rx + 68 + u * 26
            ty = ry + 36 - u * 64
            c.set_source_rgba(1.0, 0.92, 0.68, 0.62)
            c.move_to(rx, ry)
            c.curve_to(rx + 36, ry - 14, tx - 10, ty - 14, tx, ty)
            c.curve_to(tx - 10, ty + 14, rx + 26, ry + 18, rx, ry + 10)
            c.close_path()
            c.fill()

        c.restore()

    # Soft translucent celestially-draped gown with delicate vertical light folds
    c.move_to(cx - 28, cy - 178)
    c.curve_to(cx - 64, cy - 145, cx - 96, cy - 42, cx - 122, cy + 120)
    c.curve_to(cx - 142, cy + 235, cx - 165, cy + 325, cx - 152, cy + 392)
    c.curve_to(cx - 58, cy + 412, cx + 58, cy + 412, cx + 152, cy + 392)
    c.curve_to(cx + 165, cy + 325, cx + 142, cy + 235, cx + 122, cy + 120)
    c.curve_to(cx + 96, cy - 42, cx + 64, cy - 145, cx + 28, cy - 178)
    c.close_path()
    rg = cairo.LinearGradient(cx, cy - 180, cx, cy + 405)
    rg.add_color_stop_rgba(0.0, 1.0, 0.94, 0.78, 0.92)
    rg.add_color_stop_rgba(0.32, 0.96, 0.80, 0.48, 0.72)
    rg.add_color_stop_rgba(0.72, 0.88, 0.64, 0.30, 0.42)
    rg.add_color_stop_rgba(1.0, 0.76, 0.50, 0.22, 0.04)
    c.set_source(rg)
    c.fill()

    # Subtle flowing sleeve drapes + slender raised blessing hand
    for side, lift in ((-1, 16), (1, -48)):
        c.set_source_rgba(1.0, 0.89, 0.64, 0.64)
        c.move_to(cx + side * 38, cy - 152)
        c.curve_to(cx + side * 98, cy - 128, cx + side * 142, cy - 88 + lift, cx + side * 195, cy - 58 + lift)
        c.curve_to(cx + side * 165, cy - 16 + lift, cx + side * 112, cy - 2, cx + side * 58, cy - 44)
        c.close_path()
        c.fill()
        # Flowing gold cuff edge
        c.set_source_rgba(1.0, 0.97, 0.86, 0.82)
        c.set_line_width(3.2)
        c.move_to(cx + side * 48, cy - 142)
        c.curve_to(cx + side * 112, cy - 114, cx + side * 155, cy - 84 + lift, cx + side * 195, cy - 58 + lift)
        c.stroke()

    # Graceful draped sash & vertical robe fold highlights
    c.set_source_rgba(1.0, 0.96, 0.84, 0.52)
    for off, w in [(-68, 3.0), (-34, 4.2), (0, 5.2), (34, 4.2), (68, 3.0)]:
        c.set_line_width(w)
        c.move_to(cx + off * 0.36, cy - 135)
        c.curve_to(cx + off * 0.65, cy + 40, cx + off * 1.05, cy + 195, cx + off * 1.32, cy + 355)
        c.stroke()

    # Neck, serene head & flowing shoulder-length hair
    c.set_source_rgba(1.0, 0.90, 0.68, 0.82)
    c.rectangle(cx - 14, cy - 202, 28, 32)
    c.fill()
    # Soft hair halo behind cheeks
    c.set_source_rgba(0.95, 0.78, 0.44, 0.66)
    c.move_to(cx - 48, cy - 224)
    c.curve_to(cx - 62, cy - 185, cx - 64, cy - 146, cx - 44, cy - 122)
    c.line_to(cx + 44, cy - 122)
    c.curve_to(cx + 64, cy - 146, cx + 62, cy - 185, cx + 48, cy - 224)
    c.close_path()
    c.fill()
    # Head oval
    c.set_source_rgba(1.0, 0.96, 0.84, 0.95)
    c.save()
    c.translate(cx, cy - 228)
    c.scale(0.80, 1.0)
    c.arc(0, 0, 48, 0, math.tau)
    c.fill()
    c.restore()

    pil_hi = _surface_to_pil(surf)
    arr = np.asarray(pil_hi, dtype=np.float32) / 255.0
    alpha = arr[..., 3]
    rgb = np.where(alpha[..., None] > 1e-3, arr[..., :3] / np.maximum(alpha[..., None], 1e-3), 0.0)
    lum = (0.299 * rgb[..., 0] + 0.587 * rgb[..., 1] + 0.114 * rgb[..., 2]) * alpha
    glow = gaussian_filter(lum, sigma=18.0)

    out = np.zeros_like(arr)
    for ch, tint in enumerate((1.0, 0.85, 0.52)):
        out[..., ch] = np.clip(rgb[..., ch] * alpha * 0.88 + tint * glow * 0.55, 0.0, 1.0)
    out[..., 3] = np.clip(alpha * 0.92 + glow * 0.48, 0.0, 1.0)
    plate = _downsample(Image.fromarray((out * 255.0).astype(np.uint8), "RGBA"), 512, 512)

    # Importance-sample 4,500 crisp stipple particles using Sobel edge + luminance
    samp_img = pil_hi.resize((256, 256), Image.Resampling.LANCZOS)
    sarr = np.asarray(samp_img, dtype=np.float32) / 255.0
    slum = (0.299 * sarr[..., 0] + 0.587 * sarr[..., 1] + 0.114 * sarr[..., 2]) * sarr[..., 3]
    gx = sobel(slum, axis=1)
    gy = sobel(slum, axis=0)
    edge = np.hypot(gx, gy)
    edge = edge / max(1e-6, edge.max())
    prob = np.where(sarr[..., 3] > 0.06, slum * 0.48 + edge * 1.65, 0.0).ravel()
    prob /= prob.sum()

    rng = np.random.default_rng(777)
    idx = rng.choice(len(prob), size=4500, replace=True, p=prob)
    py_i, px_i = np.divmod(idx, 256)
    dots = []
    for x, y in zip(px_i, py_i):
        nx = ((float(x) + rng.uniform(-0.35, 0.35)) / 255.0 - 0.5) * 4.1
        ny = (0.5 - (float(y) + rng.uniform(-0.35, 0.35)) / 255.0) * 4.1
        br = float(np.clip(0.42 + 0.58 * (slum[y, x] * 0.55 + edge[y, x] * 0.95), 0.32, 1.0))
        dots.append([round(nx, 3), round(ny, 3), round(br, 2)])
    return plate, dots


def make_mary_kneeling() -> Image.Image:
    """Graceful side-profile kneeling Mary facing right-upward toward the angel,
    with flowing shawl/veil, gentle chin & nose, clasped hands resting on chest.
    """
    W, H = 640, 680
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    c = cairo.Context(surf)
    c.set_source_rgba(0, 0, 0, 0)
    c.paint()
    c.set_source_rgba(0.025, 0.022, 0.042, 0.99)
    gy = 626

    # Flowing sweeping mantle & kneeling hips curving cleanly to the left
    c.move_to(240, 148)  # crown of veiled head
    c.curve_to(185, 145, 142, 198, 126, 290)
    c.curve_to(108, 392, 92, 502, 74, 594)
    c.curve_to(68, 616, 86, gy, 118, gy)
    c.line_to(418, gy)
    c.curve_to(445, gy, 444, 588, 412, 562)  # front knee resting on ground
    c.curve_to(388, 520, 382, 466, 368, 418)  # folded lap/robe
    c.curve_to(362, 392, 382, 368, 398, 344)  # raised folded prayer hands near heart
    c.curve_to(410, 326, 414, 304, 404, 298)  # fingertips tip
    c.curve_to(390, 296, 370, 318, 352, 336)  # inner wrist/forearm
    c.curve_to(340, 312, 328, 286, 306, 268)  # front shoulder
    c.curve_to(314, 254, 322, 240, 322, 224)  # neck to chin
    c.line_to(332, 214)  # delicate chin
    c.line_to(330, 202)  # lips
    c.line_to(340, 192)  # nose tip facing angel
    c.curve_to(334, 178, 324, 166, 304, 156)  # forehead under veil edge
    c.curve_to(284, 146, 262, 148, 240, 148)
    c.close_path()
    c.fill()

    return _downsample(
        _add_rim_and_glow(
            _surface_to_pil(surf),
            (255, 214, 134),
            dx=-5,
            dy=4,
            glow_sigma=5.5,
            rim_strength=1.22,
            point_light=(0.76, 0.08),
            point_strength=0.95,
            point_radius=0.58,
        ),
        320,
        340,
    )


def make_journey_pair() -> Image.Image:
    """Organic draped Joseph with staff & glowing lantern leading a sculpted donkey carrying Mary."""
    W, H = 1080, 620
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    c = cairo.Context(surf)
    c.set_source_rgba(0, 0, 0, 0)
    c.paint()
    dark = (0.02, 0.024, 0.042, 0.99)
    c.set_source_rgba(*dark)
    gy = 562

    # --- Sculpted donkey carrying cloaked Mary (left) ---
    dx = 345
    # Organic barrel torso + rounded haunch & chest
    c.move_to(dx - 115, gy - 165)
    c.curve_to(dx - 108, gy - 222, dx - 38, gy - 232, dx + 38, gy - 224)
    c.curve_to(dx + 96, gy - 216, dx + 118, gy - 188, dx + 106, gy - 134)
    c.curve_to(dx + 90, gy - 98, dx - 28, gy - 98, dx - 92, gy - 112)
    c.curve_to(dx - 116, gy - 122, dx - 120, gy - 142, dx - 115, gy - 165)
    c.close_path()
    c.fill()
    # Graceful donkey neck & head slightly lowered
    c.move_to(dx + 72, gy - 196)
    c.curve_to(dx + 108, gy - 224, dx + 138, gy - 266, dx + 158, gy - 278)
    c.curve_to(dx + 178, gy - 274, dx + 206, gy - 252, dx + 218, gy - 238)
    c.curve_to(dx + 220, gy - 222, dx + 205, gy - 210, dx + 186, gy - 216)
    c.curve_to(dx + 162, gy - 224, dx + 138, gy - 178, dx + 98, gy - 134)
    c.close_path()
    c.fill()
    # Long expressive donkey ears
    c.move_to(dx + 146, gy - 272); c.curve_to(dx + 130, gy - 318, dx + 136, gy - 342, dx + 146, gy - 340); c.curve_to(dx + 156, gy - 316, dx + 158, gy - 288, dx + 162, gy - 272); c.close_path(); c.fill()
    c.move_to(dx + 158, gy - 274); c.curve_to(dx + 154, gy - 320, dx + 164, gy - 344, dx + 174, gy - 340); c.curve_to(dx + 178, gy - 314, dx + 174, gy - 286, dx + 172, gy - 270); c.close_path(); c.fill()
    # Articulated legs with slight knee bend & hooves
    c.set_line_width(19); c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_join(cairo.LINE_JOIN_ROUND)
    for hip, knee, hoof in [
        ((dx - 82, gy - 122), (dx - 102, gy - 62), (dx - 108, gy - 4)),
        ((dx - 48, gy - 118), (dx - 38, gy - 58), (dx - 22, gy - 4)),
        ((dx + 58, gy - 120), (dx + 46, gy - 62), (dx + 34, gy - 4)),
        ((dx + 86, gy - 126), (dx + 102, gy - 68), (dx + 118, gy - 4)),
    ]:
        c.move_to(*hip); c.line_to(*knee); c.line_to(*hoof); c.stroke()
    # Swishing tail with tuft
    c.set_line_width(9)
    c.move_to(dx - 110, gy - 168)
    c.curve_to(dx - 138, gy - 140, dx - 146, gy - 98, dx - 138, gy - 62)
    c.stroke()
    # Cloaked Mary seated side-saddle (one continuous flowing hood+cape silhouette!)
    c.move_to(dx - 76, gy - 172)
    c.curve_to(dx - 92, gy - 228, dx - 84, gy - 306, dx - 48, gy - 368)
    c.curve_to(dx - 34, gy - 398, dx - 10, gy - 418, dx + 12, gy - 412)  # veiled head crown
    c.curve_to(dx + 30, gy - 404, dx + 38, gy - 382, dx + 30, gy - 364)  # gentle face curve
    c.curve_to(dx + 56, gy - 344, dx + 62, gy - 294, dx + 68, gy - 238)  # draped front arm/cloak
    c.curve_to(dx + 86, gy - 200, dx + 82, gy - 164, dx + 66, gy - 148)  # saddle skirt edge
    c.line_to(dx - 74, gy - 146)
    c.close_path()
    c.fill()

    # Soft slack lead rope
    c.set_line_width(4.2)
    c.move_to(dx + 206, gy - 226)
    c.curve_to(dx + 292, gy - 188, dx + 368, gy - 234, dx + 412, gy - 282)
    c.stroke()

    # --- Joseph walking ahead with bent stride, cloak, turban & glowing lantern ---
    jx = 785
    # Flowing walking robe & hunched forward travel cloak (single connected silhouette)
    c.move_to(jx - 72, gy - 6)
    c.curve_to(jx - 78, gy - 110, jx - 74, gy - 240, jx - 52, gy - 346)  # back cape sweep
    c.curve_to(jx - 46, gy - 390, jx - 36, gy - 426, jx - 10, gy - 442)  # headdress crown
    c.curve_to(jx + 16, gy - 448, jx + 36, gy - 432, dx + 478, gy - 404)
    c.curve_to(jx + 48, gy - 390, jx + 42, gy - 372, jx + 30, gy - 364)  # brow & beard profile
    c.curve_to(jx + 56, gy - 340, jx + 68, gy - 292, jx + 62, gy - 228)
    c.curve_to(jx + 74, gy - 134, jx + 92, gy - 54, jx + 98, gy - 6)  # front striding hem
    c.line_to(jx + 34, gy - 6)
    c.curve_to(jx + 22, gy - 54, jx + 8, gy - 82, jx - 10, gy - 48)
    c.line_to(jx - 24, gy - 6)
    c.close_path()
    c.fill()
    # Left back arm holding rein
    c.set_line_width(20); c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.move_to(jx - 22, gy - 322); c.line_to(dx + 412, gy - 282); c.stroke()
    # Right forward arm holding hanging lantern
    c.set_line_width(21)
    c.move_to(jx + 38, gy - 332); c.line_to(jx + 114, gy - 302); c.stroke()
    # Tall crooked shepherd walking staff
    c.set_line_width(11)
    c.move_to(jx + 98, gy - 4); c.curve_to(jx + 112, gy - 150, jx + 122, gy - 310, jx + 132, gy - 458); c.stroke()
    # Hanging metal lantern & glowing flame window
    lx, ly = jx + 114, gy - 252
    c.set_line_width(4.5)
    c.move_to(jx + 114, gy - 302); c.line_to(lx, ly - 18); c.stroke()
    c.move_to(lx - 18, ly - 14); c.line_to(lx, ly - 24); c.line_to(lx + 18, ly - 14); c.close_path(); c.fill()
    c.rectangle(lx - 15, ly + 22, 30, 8); c.fill()
    # Warm golden flame pane
    c.set_source_rgba(1.0, 0.90, 0.50, 0.98)
    c.rectangle(lx - 11, ly - 12, 22, 34); c.fill()
    c.set_source_rgba(1.0, 0.98, 0.88, 1.0)
    c.arc(lx, ly + 8, 7, 0, math.tau); c.fill()

    return _downsample(
        _add_rim_and_glow(
            _surface_to_pil(surf),
            (255, 206, 120),
            dx=-3,
            dy=4,
            glow_sigma=5.0,
            rim_strength=0.92,
            point_light=(0.83, 0.56),
            point_strength=0.85,
            point_radius=0.32,
        ),
        540,
        310,
    )


def make_wise_men() -> Image.Image:
    """Graceful caravan of Three Wise Men riding sculpted camels with curved necks,
    bent articulated legs, draped saddlecloths, billowing cloaks & royal crowns.
    """
    W, H = 1520, 520
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    c = cairo.Context(surf)
    c.set_source_rgba(0, 0, 0, 0)
    c.paint()
    gy = 474

    def draw_camel_rider(cx: float, scale: float, crown_style: int, walk_ph: float):
        c.save()
        c.translate(cx, gy)
        c.scale(scale, scale)
        c.set_source_rgba(0.02, 0.018, 0.036, 0.99)

        # Deep-chested camel body flowing into rounded hump & rear haunch
        c.move_to(-118, -195)
        c.curve_to(-124, -238, -86, -264, -44, -268)
        c.curve_to(-26, -310, 22, -312, 42, -268)  # smooth hump
        c.curve_to(78, -262, 108, -232, 118, -184)
        c.curve_to(138, -162, 170, -172, 190, -236)  # low graceful sweeping neck dip
        c.curve_to(198, -266, 206, -304, 218, -322)
        c.line_to(266, -306)  # long camel muzzle
        c.curve_to(272, -290, 260, -278, 240, -280)
        c.curve_to(218, -282, 206, -220, 178, -158)  # underside of neck
        c.curve_to(146, -124, 108, -128, 86, -150)  # deep chest
        c.curve_to(48, -138, -38, -134, -82, -148)
        c.curve_to(-108, -156, -118, -174, -118, -195)
        c.close_path()
        c.fill()
        # Small camel ear
        c.move_to(206, -314); c.line_to(196, -334); c.line_to(216, -322); c.close_path(); c.fill()

        # Ornate draped royal saddlecloth with gentle scalloped fringe
        c.move_to(-82, -240)
        c.curve_to(-20, -252, 42, -248, 80, -226)
        c.line_to(90, -138)
        c.curve_to(42, -122, -24, -118, -94, -142)
        c.close_path()
        c.fill()

        # Articulated camel legs with natural bend & pacing stride
        sw = math.sin(walk_ph) * 28
        c.set_line_width(15); c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_join(cairo.LINE_JOIN_ROUND)
        legs = [
            ((-88, -152), (-96 + sw * 0.4, -76), (-88 + sw, -4)),
            ((-54, -148), (-48 - sw * 0.35, -76), (-56 - sw * 0.9, -4)),
            ((54, -148), (64 - sw * 0.4, -78), (52 - sw, -4)),
            ((82, -156), (92 + sw * 0.35, -80), (104 + sw * 0.9, -4)),
        ]
        for hip, knee, foot in legs:
            c.move_to(*hip); c.line_to(*knee); c.line_to(*foot); c.stroke()

        # Curved tail
        c.set_line_width(7)
        c.move_to(-116, -196); c.curve_to(-144, -166, -148, -124, -138, -88); c.stroke()

        # Royal Magi rider with billowing cape leaning gently toward the Star ahead
        c.move_to(-88, -242)
        c.curve_to(-108, -280, -96, -342, -48, -384)  # billowing trailing cape
        c.curve_to(-30, -400, -18, -412, -12, -424)  # neck/shoulder
        c.curve_to(-18, -442, -12, -462, 6, -466)  # head back
        c.curve_to(24, -468, 34, -454, 30, -434)  # regal profile
        c.curve_to(48, -406, 56, -366, 62, -330)  # front chest/arm holding gift casket
        c.line_to(84, -314)  # royal gift vessel silhouette
        c.line_to(78, -296)
        c.curve_to(58, -292, 46, -278, 44, -244)
        c.close_path()
        c.fill()

        # Distinct royal crown / turban glint
        c.set_source_rgba(1.0, 0.85, 0.42, 0.96)
        if crown_style == 0:  # Three-point gold crown
            c.move_to(-10, -456); c.line_to(-14, -480); c.line_to(0, -466); c.line_to(10, -488)
            c.line_to(20, -466); c.line_to(32, -478); c.line_to(28, -454); c.close_path(); c.fill()
        elif crown_style == 1:  # Tall regal Eastern mitre/diadem
            c.move_to(-10, -454); c.curve_to(-8, -486, 10, -502, 20, -492)
            c.curve_to(30, -484, 34, -468, 28, -454); c.close_path(); c.fill()
        else:  # Jeweled royal turban crown
            c.save(); c.translate(8, -468); c.scale(1.25, 0.72); c.arc(0, 0, 22, 0, math.tau); c.fill(); c.restore()
            c.arc(24, -484, 6, 0, math.tau); c.fill()

        c.restore()

    draw_camel_rider(315, 0.84, 2, 0.2)
    draw_camel_rider(745, 0.92, 1, 1.8)
    draw_camel_rider(1195, 1.00, 0, 3.2)

    return _downsample(
        _add_rim_and_glow(
            _surface_to_pil(surf),
            (255, 210, 122),
            dx=-4,
            dy=4,
            glow_sigma=5.0,
            rim_strength=1.08,
            point_light=(0.86, 0.02),
            point_strength=0.95,
            point_radius=0.65,
        ),
        760,
        260,
    )


def make_stable_scene() -> Image.Image:
    """Cozy rustic cedar stable ('cow house') with weathered plank wall, open amber hearth,
    hanging oil lantern, straw scatter, shingle roof eaves, and resting ox & lamb silhouettes.
    """
    W, H = 1280, 680
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    c = cairo.Context(surf)
    c.set_source_rgba(0, 0, 0, 0)
    c.paint()
    cx, gy = W * 0.5, 626

    # Warm spilling hearth glow halo
    ig = cairo.RadialGradient(cx, gy - 155, 28, cx, gy - 155, 470)
    ig.add_color_stop_rgba(0.0, 1.0, 0.88, 0.54, 0.90)
    ig.add_color_stop_rgba(0.32, 0.96, 0.58, 0.20, 0.68)
    ig.add_color_stop_rgba(0.68, 0.52, 0.22, 0.06, 0.26)
    ig.add_color_stop_rgba(1.0, 0.14, 0.05, 0.01, 0.0)
    c.set_source(ig); c.rectangle(0, 0, W, H); c.fill()

    sw, sh = 395, 296
    # Outer weathered back wall silhouette
    c.set_source_rgba(0.08, 0.048, 0.028, 0.97)
    c.move_to(cx - sw, gy); c.line_to(cx + sw, gy); c.line_to(cx + sw, gy - sh)
    c.line_to(cx, gy - sh - 180); c.line_to(cx - sw, gy - sh); c.close_path(); c.fill()

    # Warm glowing recessed doorway with horizontal timber cross-bars
    dw, dh = 265, 248
    dg = cairo.LinearGradient(cx, gy - dh, cx, gy)
    dg.add_color_stop_rgba(0.0, 0.42, 0.18, 0.05, 0.92)
    dg.add_color_stop_rgba(0.45, 0.82, 0.46, 0.14, 0.90)
    dg.add_color_stop_rgba(1.0, 0.98, 0.68, 0.26, 0.92)
    c.set_source(dg)
    c.rectangle(cx - dw, gy - dh, dw * 2, dh); c.fill()

    # Vertical cedar plank seams & grain
    c.set_source_rgba(0.18, 0.09, 0.03, 0.42); c.set_line_width(3)
    for x in range(int(cx - dw + 24), int(cx + dw), 38):
        c.move_to(x, gy - dh); c.line_to(x, gy); c.stroke()

    # Soft stone foundation blocks on outer corners
    c.set_source_rgba(0.14, 0.12, 0.11, 0.95)
    for bx in (-sw, sw - 126):
        c.rectangle(cx + bx, gy - 42, 126, 42); c.fill()
    c.set_source_rgba(0.24, 0.20, 0.18, 0.55); c.set_line_width(2)
    for bx in (-sw, sw - 126):
        c.move_to(cx + bx, gy - 20); c.line_to(cx + bx + 126, gy - 20); c.stroke()

    # Golden straw mound scatter
    rng = np.random.default_rng(42)
    for _ in range(130):
        sx = cx + rng.uniform(-260, 260)
        sy = gy - rng.uniform(2, 40)
        ang = rng.uniform(-0.34, 0.34)
        ln = rng.uniform(24, 56)
        c.set_source_rgba(0.98, 0.76, 0.30, rng.uniform(0.32, 0.78))
        c.set_line_width(3.0)
        c.move_to(sx - ln * 0.5, sy)
        c.line_to(sx + ln * 0.5 * math.cos(ang), sy + ln * 0.5 * math.sin(ang) - 7)
        c.stroke()

    # Gentle resting ox silhouette (left) with realistic broad back, head, muzzle & curved horns
    c.set_source_rgba(0.055, 0.030, 0.016, 0.97)
    ox, oy = cx - 142, gy - 4
    c.move_to(ox - 84, oy)
    c.curve_to(ox - 92, oy - 56, ox - 66, oy - 96, ox - 20, oy - 98)
    c.curve_to(ox + 26, oy - 102, ox + 56, oy - 118, ox + 78, oy - 126)  # broad shoulders
    c.curve_to(ox + 98, oy - 134, ox + 114, oy - 122, ox + 120, oy - 106)  # forehead
    c.line_to(ox + 138, oy - 84); c.curve_to(ox + 138, oy - 68, ox + 122, oy - 64, ox + 104, oy - 70)  # muzzle
    c.curve_to(ox + 92, oy - 48, ox + 76, oy - 18, ox + 66, oy)  # folded brisket
    c.close_path(); c.fill()
    # Curved ox horns
    c.set_line_width(7); c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.move_to(ox + 100, oy - 126); c.curve_to(ox + 92, oy - 152, ox + 78, oy - 160, ox + 72, oy - 156); c.stroke()
    c.move_to(ox + 112, oy - 122); c.curve_to(ox + 124, oy - 146, ox + 136, oy - 154, ox + 142, oy - 150); c.stroke()

    # Curled resting lamb silhouette (right)
    lx, ly = cx + 145, gy - 4
    c.move_to(lx + 52, ly)
    c.curve_to(lx + 60, ly - 32, lx + 42, ly - 58, lx + 12, ly - 58)
    c.curve_to(lx - 10, ly - 64, lx - 30, ly - 52, lx - 38, ly - 44)
    c.curve_to(lx - 52, ly - 60, lx - 70, ly - 52, lx - 76, ly - 38)  # gentle lamb head
    c.line_to(lx - 86, ly - 24); c.curve_to(lx - 84, ly - 14, lx - 72, ly - 12, lx - 58, ly - 18)
    c.curve_to(lx - 46, ly - 8, lx - 28, ly, lx + 52, ly); c.close_path(); c.fill()

    # Heavy cedar timber frame, gable rafters & diagonal braces
    timber = (0.04, 0.025, 0.015, 0.99)
    c.set_source_rgba(*timber); c.set_line_width(28); c.set_line_cap(cairo.LINE_CAP_SQUARE)
    c.move_to(cx - sw, gy); c.line_to(cx - sw, gy - sh); c.stroke()
    c.move_to(cx + sw, gy); c.line_to(cx + sw, gy - sh); c.stroke()
    c.set_line_width(18)
    c.move_to(cx - sw, gy - sh + 28); c.line_to(cx + sw, gy - sh + 28); c.stroke()
    c.set_line_width(14)
    c.move_to(cx - dw, gy); c.line_to(cx - dw, gy - dh); c.stroke()
    c.move_to(cx + dw, gy); c.line_to(cx + dw, gy - dh); c.stroke()
    c.move_to(cx - dw, gy - dh); c.line_to(cx + dw, gy - dh); c.stroke()
    c.set_line_width(12)
    c.move_to(cx - 210, gy - sh + 28); c.line_to(cx, gy - sh - 158); c.stroke()
    c.move_to(cx + 210, gy - sh + 28); c.line_to(cx, gy - sh - 158); c.stroke()
    c.move_to(cx, gy - sh + 28); c.line_to(cx, gy - sh - 158); c.stroke()

    # Warm glowing oil lantern hanging from roof peak beam
    c.set_line_width(4); c.move_to(cx, gy - sh + 28); c.line_to(cx, gy - dh + 38); c.stroke()
    c.set_source_rgba(1.0, 0.94, 0.72, 1.0)
    c.rectangle(cx - 10, gy - dh + 38, 20, 26); c.fill()
    c.set_source_rgba(*timber); c.rectangle(cx - 13, gy - dh + 32, 26, 7); c.fill()
    c.rectangle(cx - 13, gy - dh + 63, 26, 7); c.fill()

    # Heavy overhanging pitched shingle roof eaves
    c.set_source_rgba(*timber); c.set_line_width(38); c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.move_to(cx - sw - 92, gy - sh + 36); c.line_to(cx, gy - sh - 188); c.stroke()
    c.move_to(cx + sw + 92, gy - sh + 36); c.line_to(cx, gy - sh - 188); c.stroke()
    # Frost/starlight rim along upper ridge
    c.set_source_rgba(0.90, 0.94, 1.0, 0.44); c.set_line_width(4.5)
    c.move_to(cx - sw - 92, gy - sh + 18); c.line_to(cx, gy - sh - 205); c.line_to(cx + sw + 92, gy - sh + 18); c.stroke()

    return _downsample(_surface_to_pil(surf), 640, 340)


def make_manger_holy() -> Image.Image:
    """Emotional centerpiece Nativity vignette: tenderly bowed Mary & Joseph kneeling
    beside a slatted wooden manger with golden hay & glowing swaddled Child,
    flanked by recognizable resting horned ox & curled woolly lamb.
    Point-lit warmly FROM the crib outward!
    """
    W, H = 1280, 660
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    c = cairo.Context(surf)
    c.set_source_rgba(0, 0, 0, 0)
    c.paint()
    cx, gy = W * 0.5, 608

    # Soft radiant halo glowing directly from the swaddled Child
    cg = cairo.RadialGradient(cx, gy - 148, 8, cx, gy - 148, 220)
    cg.add_color_stop_rgba(0.0, 1.0, 0.98, 0.88, 0.92)
    cg.add_color_stop_rgba(0.26, 1.0, 0.84, 0.50, 0.56)
    cg.add_color_stop_rgba(0.65, 0.98, 0.64, 0.28, 0.16)
    cg.add_color_stop_rgba(1.0, 0.95, 0.52, 0.18, 0.0)
    c.set_source(cg); c.arc(cx, gy - 148, 220, 0, math.tau); c.fill()

    # Crossed timber manger frame with slatted cradle sides
    c.set_source_rgba(0.07, 0.036, 0.018, 0.99)
    c.set_line_width(17); c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.move_to(cx - 102, gy); c.line_to(cx + 68, gy - 122); c.stroke()
    c.move_to(cx + 102, gy); c.line_to(cx - 68, gy - 122); c.stroke()
    c.set_line_width(13)
    c.move_to(cx - 88, gy - 118); c.line_to(cx + 88, gy - 118); c.stroke()
    # Woven hay wisps spilling softly from manger
    for off, ang, ln in [(-72, -0.35, 36), (-50, -0.5, 32), (48, 0.45, 34), (72, 0.3, 38), (0, -0.1, 44)]:
        c.set_source_rgba(0.98, 0.82, 0.44, 0.85); c.set_line_width(3.6)
        c.move_to(cx + off, gy - 116)
        c.line_to(cx + off + math.cos(ang) * ln, gy - 124 - abs(math.sin(ang)) * ln * 0.45)
        c.stroke()
    # Radiant swaddled Child tucked warmly in straw
    c.set_source_rgba(1.0, 0.96, 0.82, 0.99)
    c.save(); c.translate(cx - 4, gy - 134); c.rotate(-0.08); c.scale(1.55, 0.65); c.arc(0, 0, 36, 0, math.tau); c.fill(); c.restore()
    c.set_source_rgba(1.0, 0.98, 0.92, 1.0)
    c.arc(cx - 42, gy - 148, 22, 0, math.tau); c.fill()

    # Mary kneeling gracefully on the left, leaning tenderly forward toward the Babe
    dark = (0.028, 0.020, 0.028, 0.99)
    c.set_source_rgba(*dark)
    mx = cx - 235
    c.move_to(mx - 126, gy)  # trailing rear robe hem
    c.curve_to(mx - 118, gy - 125, mx - 86, gy - 238, mx - 38, gy - 308)  # sweeping veiled back
    c.curve_to(mx - 14, gy - 342, mx + 22, gy - 356, mx + 52, gy - 344)  # bowed veiled head crown
    c.curve_to(mx + 74, gy - 332, mx + 82, gy - 306, mx + 68, gy - 282)  # serene bowed face profile
    c.line_to(mx + 74, gy - 270)  # gentle chin
    c.curve_to(mx + 96, gy - 246, mx + 122, gy - 208, mx + 148, gy - 168)  # outstretched tender arms toward crib
    c.curve_to(mx + 144, gy - 152, mx + 126, gy - 150, mx + 108, gy - 168)
    c.curve_to(mx + 96, gy - 112, mx + 88, gy - 50, mx + 84, gy)  # front kneeling cloak fold
    c.close_path()
    c.fill()

    # Joseph kneeling reverently on the right, slightly taller, bowed over the Child
    jx = cx + 245
    c.move_to(jx + 128, gy)
    c.curve_to(jx + 124, gy - 135, jx + 92, gy - 266, jx + 48, gy - 344)  # broad shoulder & mantle
    c.curve_to(jx + 28, gy - 384, jx - 10, gy - 398, jx - 38, gy - 386)  # hooded turban crown
    c.curve_to(jx - 62, gy - 374, jx - 68, gy - 346, jx - 56, gy - 322)  # bowed brow/beard profile
    c.curve_to(jx - 68, gy - 294, jx - 98, gy - 248, jx - 116, gy - 204)  # folded reverent cloak/hands
    c.curve_to(jx - 102, gy - 172, jx - 86, gy - 144, jx - 82, gy - 98)
    c.curve_to(jx - 82, gy - 52, jx - 74, gy - 16, jx - 68, gy)
    c.close_path()
    c.fill()

    # Resting broad-shouldered horned ox (far left)
    ox = cx - 475
    c.move_to(ox - 102, gy)
    c.curve_to(ox - 112, gy - 68, ox - 84, gy - 118, ox - 28, gy - 120)
    c.curve_to(ox + 26, gy - 124, ox + 64, gy - 146, ox + 90, gy - 154)
    c.curve_to(ox + 114, gy - 164, ox + 132, gy - 150, ox + 140, gy - 130)
    c.line_to(ox + 162, gy - 104)
    c.curve_to(ox + 162, gy - 84, ox + 142, gy - 78, ox + 122, gy - 86)
    c.curve_to(ox + 108, gy - 58, ox + 88, gy - 22, ox + 78, gy)
    c.close_path(); c.fill()
    c.set_line_width(9); c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.move_to(ox + 114, gy - 154); c.curve_to(ox + 102, gy - 188, ox + 82, gy - 200, ox + 72, gy - 194); c.stroke()
    c.move_to(ox + 130, gy - 148); c.curve_to(ox + 146, gy - 178, ox + 164, gy - 188, ox + 174, gy - 182); c.stroke()

    # Curled woolly lamb (far right) with scalloped fleece contour
    lx = cx + 475
    c.move_to(lx + 68, gy)
    c.curve_to(lx + 80, gy - 38, lx + 58, gy - 72, lx + 24, gy - 72)
    c.curve_to(lx + 2, gy - 82, lx - 24, gy - 76, lx - 40, gy - 62)
    c.curve_to(lx - 58, gy - 80, lx - 82, gy - 70, lx - 92, gy - 52)
    c.line_to(lx - 108, gy - 34)
    c.curve_to(lx - 104, gy - 18, lx - 86, gy - 16, lx - 72, gy - 22)
    c.curve_to(lx - 56, gy - 8, lx - 32, gy, lx + 68, gy)
    c.close_path(); c.fill()
    # Little resting lamb ear
    c.move_to(lx - 76, gy - 62); c.line_to(lx - 64, gy - 82); c.line_to(lx - 62, gy - 56); c.close_path(); c.fill()

    return _downsample(
        _add_rim_and_glow(
            _surface_to_pil(surf),
            (255, 212, 128),
            dx=0,
            dy=3,
            glow_sigma=6.0,
            rim_strength=0.62,
            point_light=(0.50, 0.72),
            point_strength=1.75,
            point_radius=0.42,
        ),
        640,
        330,
    )


def make_shepherds() -> Image.Image:
    """Two draped shepherds gazing upward toward the heavenly aurora choir with curved crooks
    and a resting flock of woolly sheep.
    """
    W, H = 1040, 420
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    c = cairo.Context(surf)
    c.set_source_rgba(0, 0, 0, 0)
    c.paint()
    gy = 392
    c.set_source_rgba(0.014, 0.024, 0.036, 0.99)

    # Left shepherd (taller, mantle swirling softly, looking upward right)
    sx, sc = 295, 1.0
    c.move_to(sx - 56, gy)
    c.curve_to(sx - 64, gy - 102, sx - 52, gy - 196, sx - 28, gy - 246)
    c.curve_to(sx - 24, gy - 274, sx - 10, gy - 294, sx + 12, gy - 290)  # tilted upward head
    c.curve_to(sx + 28, gy - 282, sx + 26, gy - 262, sx + 16, gy - 248)
    c.curve_to(sx + 38, gy - 224, sx + 54, gy - 184, sx + 52, gy - 134)
    c.curve_to(sx + 58, gy - 82, sx + 50, gy - 32, sx + 48, gy)
    c.close_path(); c.fill()
    # Curved shepherd crook
    c.set_line_width(8); c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.move_to(sx + 66, gy); c.line_to(sx + 82, gy - 276); c.stroke()
    c.arc(sx + 64, gy - 276, 18, math.pi, math.tau); c.stroke()

    # Right shepherd (kneeling/leaning subtly in awe, looking upward left)
    sx2 = 720
    c.move_to(sx2 + 54, gy)
    c.curve_to(sx2 + 62, gy - 94, sx2 + 46, gy - 178, sx2 + 24, gy - 224)
    c.curve_to(sx2 + 20, gy - 252, sx2 + 6, gy - 272, sx2 - 14, gy - 268)
    c.curve_to(sx2 - 30, gy - 260, sx2 - 26, gy - 240, sx2 - 18, gy - 226)
    c.curve_to(sx2 - 38, gy - 204, sx2 - 50, gy - 166, sx2 - 48, gy - 118)
    c.curve_to(sx2 - 52, gy - 72, sx2 - 48, gy - 28, sx2 - 46, gy)
    c.close_path(); c.fill()
    c.move_to(sx2 - 64, gy); c.line_to(sx2 - 78, gy - 252); c.stroke()
    c.arc(sx2 - 60, gy - 252, 18, math.pi, math.tau); c.stroke()

    # Resting woolly sheep flock (scalloped silhouettes + gentle heads & ears)
    for ox, r, face_dir in [(148, 25, 1), (412, 22, 1), (496, 27, -1), (584, 21, 1), (866, 26, -1)]:
        c.move_to(ox - r * 1.4, gy)
        c.curve_to(ox - r * 1.55, gy - r * 1.25, ox - r * 0.75, gy - r * 1.85, ox, gy - r * 1.65)
        c.curve_to(ox + r * 0.85, gy - r * 1.85, ox + r * 1.55, gy - r * 1.25, ox + r * 1.38, gy)
        c.close_path(); c.fill()
        hx = ox + face_dir * r * 1.32
        hy = gy - r * 1.15
        c.save(); c.translate(hx, hy); c.scale(0.95, 0.75); c.arc(0, 0, r * 0.56, 0, math.tau); c.fill(); c.restore()
        # Ear
        c.move_to(hx - face_dir * 4, hy - r * 0.35); c.line_to(hx - face_dir * r * 0.45, hy - r * 0.85); c.line_to(hx + face_dir * 4, hy - r * 0.25); c.close_path(); c.fill()

    return _downsample(
        _add_rim_and_glow(
            _surface_to_pil(surf),
            (132, 246, 212),
            dx=0,
            dy=5,
            glow_sigma=5.0,
            rim_strength=1.18,
            point_light=(0.50, -0.15),
            point_strength=0.95,
            point_radius=0.85,
        ),
        520,
        210,
    )


def _to_data_uri(img: Image.Image, fmt: str = "PNG") -> str:
    buf = io.BytesIO()
    if fmt == "JPEG":
        img.convert("RGB").save(buf, format="JPEG", quality=86, optimize=True)
        mime = "image/jpeg"
    else:
        img.save(buf, format="PNG", optimize=True)
        mime = "image/png"
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:{mime};base64,{b64}"


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    RAW_DIR.mkdir(parents=True, exist_ok=True)

    sky = make_sky_nebula()
    angel_plate, angel_dots = make_angel()
    mary = make_mary_kneeling()
    journey = make_journey_pair()
    wise_men = make_wise_men()
    stable = make_stable_scene()
    manger = make_manger_holy()
    shepherds = make_shepherds()

    sky.save(RAW_DIR / "sky_nebula.jpg", quality=90)
    for name, im in [
        ("angel_plate", angel_plate),
        ("mary_kneeling", mary),
        ("journey_pair", journey),
        ("wise_men", wise_men),
        ("stable_scene", stable),
        ("manger_holy", manger),
        ("shepherds_hill", shepherds),
    ]:
        im.save(RAW_DIR / f"{name}.png")

    payload = {
        "skyNebula": _to_data_uri(sky, "JPEG"),
        "angelPlate": _to_data_uri(angel_plate, "PNG"),
        "angelDots": angel_dots,
        "maryKneeling": _to_data_uri(mary, "PNG"),
        "journeyPair": _to_data_uri(journey, "PNG"),
        "wiseMen": _to_data_uri(wise_men, "PNG"),
        "stableScene": _to_data_uri(stable, "PNG"),
        "mangerHoly": _to_data_uri(manger, "PNG"),
        "shepherdsHill": _to_data_uri(shepherds, "PNG"),
    }
    out_js = OUT_DIR / "art-data.js"
    out_js.write_text(
        "window.__NATIVITY_ART__ = " + json.dumps(payload, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )
    print(f"Generated 8 high-craft plates + {len(angel_dots)} angel stipples -> {out_js} ({out_js.stat().st_size/1024:.1f} KB)")


if __name__ == "__main__":
    main()
