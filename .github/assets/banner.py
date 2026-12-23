#!/usr/bin/env python3
"""Draws the README's banner, light and dark: python3 .github/assets/banner.py"""

import re
from pathlib import Path

ASSETS = Path(__file__).resolve().parent
APPS = ASSETS.parent.parent / "apps"

WIDTH, HEIGHT = 1280, 400
PITCH, TILE = 112, 96

# Slots are (column, row) from the center. The logo covers columns -2 to 2 of row 0.
# Apps drop in from top to bottom of this list, then each one goes round its slots.
# The first slot is also where it sits for people who turned motion off.
SLOTS = {
    "ghost": [(-3, -1), (0, 1), (4, -1)],
    "plausible": [(3, 0), (-1, -1), (-3, 1)],
    "gitea": [(-2, 1), (3, -1), (-3, 0)],
    "n8n": [(1, -1), (-4, 0), (3, 1)],
    "uptime-kuma": [(2, 1), (-2, -1), (4, 0)],
}
# Empty slots that light up with a plus, in turn.
PLUSES = [(-1, 1), (2, -1), (-4, 1), (0, -1), (4, 1), (1, 1)]

# Seconds
DROP_START, DROP_STAGGER = 0.4, 0.28
MOVE_START, MOVE_STAGGER, MOVE_LOOP = 5, 2.4, 36
PLUS_START, PLUS_STAGGER = 3, 3
PLUS_LOOP = PLUS_STAGGER * len(PLUSES)

BOUNCE = "cubic-bezier(.3,1.5,.5,1)"
OUTLINE = ' stroke-width="1.5"'

THEMES = {
    "light": dict(suffix="", bg="#F4F5F8", tile="#FFFFFF", line="#DDE0E8", slot="#A9B1C6",
                  plus="#5B74B8", glow="#1C398E", glow_opacity=".10"),
    "dark": dict(suffix=".dark", bg="#0B0D14", tile="#161922", line="#2A2F3D", slot="#46506B",
                 plus="#7C97E8", glow="#3B63D9", glow_opacity=".26"),
}


def under_logo(slot):
    return slot[1] == 0 and abs(slot[0]) <= 2


def center(slot):
    return WIDTH // 2 + slot[0] * PITCH, HEIGHT // 2 + slot[1] * PITCH


def themed(folder, suffix):
    logo = folder / f"logo{suffix}.svg"
    return logo if logo.exists() else folder / "logo.svg"


def read_svg(path):
    svg = path.read_text()
    fill = re.search(r'<svg[^>]*?fill="([^"]+)"', svg)
    body = svg[svg.index(">") + 1 : svg.rindex("</svg>")]
    return re.sub(r"<title>.*?</title>", "", body), fill.group(1) if fill else "#000"


def delay(seconds):
    return f"animation-delay:{seconds:.2f}s"


def moves(app):
    home = SLOTS[app][0]
    stops = [((c - home[0]) * PITCH, (r - home[1]) * PITCH) for c, r in SLOTS[app]]
    frames = ""
    for i, (x, y) in enumerate(stops):
        next_x, next_y = stops[(i + 1) % len(stops)]
        start = i * 100 / len(stops)
        frames += (
            f"{start:.2f}%{{opacity:1;transform:translate({x}px,{y}px);animation-timing-function:ease-in}}"
            f"{start + 1.2:.2f}%{{opacity:0;transform:translate({x}px,{y}px) scale(.8);animation-timing-function:step-end}}"
            f"{start + 1.8:.2f}%{{opacity:0;transform:translate({next_x}px,{next_y - 36}px) scale(.8);animation-timing-function:{BOUNCE}}}"
            f"{start + 3.8:.2f}%{{opacity:1;transform:translate({next_x}px,{next_y}px)}}"
        )
    return f"@keyframes {app}{{{frames}to{{opacity:1;transform:none}}}}"


def style():
    return "\n".join([
        ".plus{opacity:0}",
        "@media (prefers-reduced-motion:no-preference){",
        ".drop,.move{transform-box:fill-box;transform-origin:center}",
        f".drop{{animation:drop .7s {BOUNCE} backwards}}",
        f".move{{animation:{MOVE_LOOP}s infinite}}",
        f".plus{{animation:plus {PLUS_LOOP}s ease-in-out infinite backwards}}",
        "@keyframes drop{0%{opacity:0;transform:translateY(-36px) scale(.8)}45%{opacity:1}}",
        "@keyframes plus{0%,20%,to{opacity:0}7%,13%{opacity:1}}",
        *(moves(app) for app in SLOTS),
        "}",
    ])


def box(slot, attributes=""):
    x, y = center(slot)
    return f'<rect x="{x - TILE // 2}" y="{y - TILE // 2}" width="{TILE}" height="{TILE}" rx="24"{attributes}/>'


def tile(x, y, width, theme):
    return (f'<rect x="{x + .5}" y="{y + .5}" width="{width - 1}" height="{TILE - 1}" rx="24" '
            f'fill="{theme["tile"]}" stroke="{theme["line"]}"/>')


def plus(i, slot, theme):
    x, y = center(slot)
    return (f'<g class="plus" style="{delay(PLUS_START + i * PLUS_STAGGER)}" stroke="{theme["plus"]}" '
            f'stroke-width="2.5" stroke-linecap="round" stroke-dasharray="none">{box(slot, OUTLINE)}'
            f'<path d="M{x - 10} {y}h20M{x} {y - 10}v20"/></g>')


def app_tile(i, app, theme):
    x, y = center(SLOTS[app][0])
    body, fill = read_svg(themed(APPS / app, theme["suffix"]))
    return (f'<g class="move" style="animation-name:{app};{delay(MOVE_START + i * MOVE_STAGGER)}">'
            f'<g class="drop" style="{delay(DROP_START + i * DROP_STAGGER)}">'
            f'{tile(x - TILE // 2, y - TILE // 2, TILE, theme)}'
            f'<svg x="{x - 22}" y="{y - 22}" width="44" height="44" viewBox="0 0 24 24" fill="{fill}">{body}</svg></g></g>')


def logo_tile(theme):
    x, y = center((0, 0))
    width = 5 * PITCH - (PITCH - TILE)
    body, _ = read_svg(themed(ASSETS, theme["suffix"]))
    return (f'{tile(x - width // 2, y - TILE // 2, width, theme)}'
            f'<svg x="{x - 139.5}" y="{y - 26}" width="279.2" height="52" viewBox="52 46.4 386.6 72">{body}</svg>')


def banner(theme):
    x, y = center((0, 0))
    empty = [(c, r) for r in range(-2, 3) for c in range(-6, 7) if not under_logo((c, r))]
    return "\n".join([
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {HEIGHT}" width="{WIDTH}" height="{HEIGHT}" role="img">',
        "<title>deploykit catalog</title>",
        f"<style>{style()}</style>",
        "<defs>",
        f'<radialGradient id="glow"><stop stop-color="{theme["glow"]}" stop-opacity="{theme["glow_opacity"]}"/>'
        f'<stop offset="1" stop-color="{theme["glow"]}" stop-opacity="0"/></radialGradient>',
        f'<radialGradient id="fade" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate({x} {y}) scale(640 330)">'
        '<stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>',
        f'<mask id="edges" maskUnits="userSpaceOnUse" x="0" y="0" width="{WIDTH}" height="{HEIGHT}">'
        f'<rect width="{WIDTH}" height="{HEIGHT}" fill="url(#fade)"/></mask>',
        f'<clipPath id="corners"><rect width="{WIDTH}" height="{HEIGHT}" rx="24"/></clipPath>',
        "</defs>",
        '<g clip-path="url(#corners)">',
        f'<rect width="{WIDTH}" height="{HEIGHT}" fill="{theme["bg"]}"/>',
        f'<ellipse cx="{x}" cy="{y}" rx="600" ry="320" fill="url(#glow)"/>',
        f'<g mask="url(#edges)" fill="none" stroke="{theme["slot"]}" stroke-width="1.5" stroke-dasharray="4 6">',
        *(box(slot) for slot in empty),
        *(plus(i, slot, theme) for i, slot in enumerate(PLUSES)),
        "</g>",
        *(app_tile(i, app, theme) for i, app in enumerate(SLOTS)),
        logo_tile(theme),
        "</g>",
        "</svg>",
        "",
    ])


used = [slot for slots in SLOTS.values() for slot in slots] + PLUSES
if len(used) != len(set(used)) or any(map(under_logo, used)):
    raise SystemExit("Two tiles share a slot, or one is under the logo.")

for name, theme in THEMES.items():
    (ASSETS / f"banner-{name}.svg").write_text(banner(theme))
