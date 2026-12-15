"""Скачивание иллюстративных фотографий и шрифтов для демоверсии."""

from pathlib import Path
from urllib.request import Request, urlopen
import re


ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / "assets" / "images"
FONTS = ROOT / "assets" / "fonts"
IMAGES.mkdir(parents=True, exist_ok=True)
FONTS.mkdir(parents=True, exist_ok=True)

PHOTOS = {
    "hero-summer-lake.webp": ("1781783591238-4982700b967a", 2200),
    "hero-lake.webp": ("1764624572264-5db91ea96fa0", 2200),
    "hotel-room.webp": ("1734599505058-6653a0d8d3ff", 1000),
    "lodge.webp": ("1687614706800-22f780f2cb11", 1000),
    "sauna.webp": ("1689093198178-25e11b603a3e", 1000),
    "banquet.webp": ("1768594238792-95da17eb1fd2", 1000),
    "pine-path.webp": ("1674976693197-788eeaf08638", 900),
    "winter.webp": ("1767514888157-0559c4dae2d8", 1000),
}


def get(url: str) -> bytes:
    request = Request(url, headers={"User-Agent": "Mozilla/5.0 Chrome/120.0.0.0 Safari/537.36"})
    with urlopen(request, timeout=30) as response:
        return response.read()


for filename, (photo_id, width) in PHOTOS.items():
    target = IMAGES / filename
    url = f"https://images.unsplash.com/photo-{photo_id}?fit=crop&w={width}&q=78&fm=webp"
    target.write_bytes(get(url))
    print(f"{target.relative_to(ROOT)}: {target.stat().st_size} байт")

font_url = (
    "https://fonts.googleapis.com/css2?"
    "family=PT+Sans:wght@400;700&"
    "family=PT+Serif:ital,wght@0,400;0,700;1,400&display=swap"
)
font_css = get(font_url).decode("utf-8")
font_urls = list(dict.fromkeys(re.findall(r"https://fonts\.gstatic\.com/[^)]+", font_css)))
for index, url in enumerate(font_urls, start=1):
    extension = ".woff2" if ".woff2" in url else ".ttf" if ".ttf" in url else ".woff"
    filename = f"font-{index}{extension}"
    target = FONTS / filename
    target.write_bytes(get(url))
    font_css = font_css.replace(url, f"fonts/{filename}")
    print(f"{target.relative_to(ROOT)}: {target.stat().st_size} байт")

(ROOT / "assets" / "fonts.css").write_text(font_css, encoding="utf-8")
