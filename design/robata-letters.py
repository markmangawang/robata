"""Draw the five letters of ROBATA and put them in the site's Mincho font file.

Usage: python robata-letters.py <in.woff2> <out.woff2>   (needs fonttools and brotli)
Units: 1000 to the em, capitals 930 high, the proportions of the Robata logo.
"""
import sys
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

H = 930


def stem(x, w, top=H, foot=20):
    """A brush-cut upright: slanted start with a spur, narrow waist, flared foot."""
    r = x + w
    return f"M{x-foot} 0 C{x-4} 40 {x} 120 {x} 230 L{x} {top-150} C{x} {top-95} {x-8} {top-62} {x-34} {top-34} L{r-14} {top} C{r+2} {top-40} {r} {top-90} {r} {top-150} L{r} 230 C{r} 120 {r+4} 40 {r+foot} 0 Z"


def bowl(x, right, top, bottom, side, thin):
    """A half ring: thin where the brush turns, heavy on the side."""
    mid, edge = (top + bottom) / 2, right - side
    h, i = (top - bottom) / 2, (top - bottom) / 2 - thin
    return (f"M{x} {top} L{x+45} {top} C{right-55} {top} {right} {mid+h*.62} {right} {mid} C{right} {mid-h*.62} {right-55} {bottom} {x+45} {bottom} L{x} {bottom} Z "
            f"M{x} {bottom+thin} L{x+40} {bottom+thin} C{edge-22} {bottom+thin} {edge} {mid-i*.55} {edge} {mid-6} C{edge} {mid+i*.6} {edge-30} {top-thin} {x+40} {top-thin} L{x} {top-thin} Z")


T = ["M14 850 C8 874 0 900 -8 928 C18 912 48 906 84 906 L318 906 C344 912 362 926 380 950 C396 924 412 890 424 850 Z",
     "M140 0 C156 40 160 120 160 230 L160 880 L274 880 L274 230 C274 120 278 40 294 0 Z"]
A = ["M14 0 C62 70 84 150 104 250 L214 848 L262 806 L164 250 C146 150 146 70 164 0 Z",
     "M176 884 L262 930 C276 925 284 915 288 896 L404 236 C420 140 440 60 478 0 L300 0 C306 70 300 140 284 236 L204 760 C210 812 206 856 176 884 Z",
     "M130 262 L130 314 L330 314 L330 262 Z"]
LETTERS = {  # advance width, strokes
    "R": (462, [stem(62, 112), bowl(160, 410, H, 418, 112, 54),
                "M172 445 L262 452 C298 300 346 110 478 0 L326 0 C262 90 222 280 172 445 Z"]),
    "O": (446, ["M223 942 C345 942 404 760 404 465 C404 170 345 -12 223 -12 C101 -12 42 170 42 465 C42 760 101 942 223 942 Z "
                "M214 888 C164 888 156 700 156 478 C156 230 176 42 232 42 C282 42 290 230 290 452 C290 700 270 888 214 888 Z"]),
    "B": (446, [stem(62, 112), bowl(160, 386, H, 468, 108, 52), bowl(160, 412, 520, 0, 114, 54)]),
    "A": (484, A),
    "T": (424, T),
}


def draw(path, pen):
    parts, i, opened = path.replace("M", " M ").replace("L", " L ").replace("C", " C ").replace("Z", " Z ").split(), 0, False
    while i < len(parts):
        op, n = parts[i], {"M": 1, "L": 1, "C": 3, "Z": 0}[parts[i]]
        pts = [(float(parts[i + 1 + 2 * k]), float(parts[i + 2 + 2 * k])) for k in range(n)]
        {"M": pen.moveTo, "L": pen.lineTo, "C": pen.curveTo, "Z": pen.closePath}[op](*pts)
        i += 1 + 2 * n


def area(path):
    pts = []

    class Corners:
        moveTo = lineTo = lambda self, p: pts.append(p)
        curveTo = lambda self, *p: pts.extend(p)
        closePath = lambda self: None
    draw(path, Corners())
    return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(pts, pts[1:] + pts[:1]))


def glyph(strokes):
    pen = TTGlyphPen(None)
    for stroke in strokes:
        contours = ["M" + c for c in stroke.split("M") if c.strip()]
        for k, contour in enumerate(contours):
            # Outlines run clockwise and counters the other way, so overlapping strokes stay solid.
            clockwise = area(contour) < 0
            draw(contour, Cu2QuPen(pen, 0.6, reverse_direction=clockwise != (k == 0)))
    g = pen.glyph()
    g.flags[0] |= 0x40  # overlapping outlines
    return g


font = TTFont(sys.argv[1])
order = font.getGlyphOrder()
for letter, (width, strokes) in LETTERS.items():
    name = letter  # the name fonttools gives it on reading, so a second run replaces it
    if name not in order:
        order = order + [name]
        font.setGlyphOrder(order)
    g = glyph(strokes)
    font["glyf"][name] = g
    g.recalcBounds(font["glyf"])
    font["hmtx"][name] = (width, g.xMin)
    if "vmtx" in font:
        font["vmtx"][name] = (1000, 880 - g.yMax)
    for table in font["cmap"].tables:
        if table.isUnicode() and table.format != 14:
            table.cmap[ord(letter)] = name
font.flavor = "woff2"
font.save(sys.argv[2])
