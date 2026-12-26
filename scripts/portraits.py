"""Turns a photo and its mask into the ink portrait used on the site.

Usage: python3 portraits.py photo.jpg mask.png ../src/assets
"""
import sys
from pathlib import Path

import cv2
import numpy as np

SIZE = 1600


def smoothstep(low, high, x):
    t = np.clip((x - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


def ink(gray, sigma):
    """Dark strokes along edges (extended difference of Gaussians)."""
    near = cv2.GaussianBlur(gray, (0, 0), sigma)
    far = cv2.GaussianBlur(gray, (0, 0), sigma * 1.6)
    return smoothstep(-0.022, -0.004, near - far)


def tones(gray):
    """Soft posterised greys, like flat ink washes."""
    stops = [(0.17, 0.05), (0.33, 0.20), (0.50, 0.42), (0.64, 0.66), (0.80, 0.83)]
    result = np.full_like(gray, 0.05)
    previous = 0.05
    for threshold, value in stops:
        result += (value - previous) * smoothstep(threshold - 0.035, threshold + 0.035, gray)
        previous = value
    return result


def save(path, gray, alpha, width):
    rgba = np.dstack([gray, gray, gray, alpha])
    rgba = (np.clip(rgba, 0, 1) * 255).astype(np.uint8)
    height = round(rgba.shape[0] * width / rgba.shape[1])
    rgba = cv2.resize(rgba, (width, height), interpolation=cv2.INTER_AREA)
    cv2.imwrite(str(path), rgba, [cv2.IMWRITE_WEBP_QUALITY, 84])


def main():
    photo, mask, out = sys.argv[1], sys.argv[2], Path(sys.argv[3])
    image = cv2.resize(cv2.imread(photo), (SIZE, SIZE), interpolation=cv2.INTER_AREA)
    alpha = cv2.imread(mask, cv2.IMREAD_GRAYSCALE).astype(np.float32) / 255
    alpha = cv2.GaussianBlur(cv2.resize(alpha, (SIZE, SIZE), interpolation=cv2.INTER_CUBIC), (0, 0), 1.5)
    alpha = smoothstep(0.45, 0.8, alpha)

    for _ in range(4):
        image = cv2.bilateralFilter(image, 9, 28, 9)
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    grain = np.random.default_rng(7).normal(0, 0.028, gray.shape).astype(np.float32)
    drawn = tones(gray) * (0.12 + 0.88 * ink(gray, 2.2)) + grain

    save(out / "portrait.webp", drawn[330:1600, 165:1435], alpha[330:1600, 165:1435], 480)


main()
