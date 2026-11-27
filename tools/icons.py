#!/usr/bin/env python3
"""Turn each project's real Android adaptive icon into a web SVG tile.

Reads the launcher resources that actually ship inside each project and
rewrites them as a single 108x108 SVG (rounded tile). No invented artwork:
if a project has no usable icon, the script says so and the site falls back
to a typographic treatment.
"""
import os
import re
import sys
import xml.etree.ElementTree as ET

WS = "/workspace"
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "media", "icons")
A = "{http://schemas.android.com/apk/res/android}"
AAPT = "{http://schemas.android.com/aapt}"

PROJECTS = {
    "arc": "ARC",
    "lumen": "Lumen",
    "scope": "SCOPE",
    "memora": "MEMORA",
    "aven": "Aven",
    "serein": "Serein",
    "echovoice": "EchoVoice",
    "aurio": "Aurio",
    "qclear": "Qclear",
    "sentinel": "Sentinel",
    "taskbridge": "TaskBridge",
    "friendsim": "FriendSim",
}


def res_dir(name, sub):
    p = os.path.join(WS, name, "app", "src", "main", "res", sub)
    return p if os.path.isdir(p) else None


def find_res(name, kind, ident):
    """Locate @kind/ident inside a project, any density folder."""
    base = res_dir(name, "")
    if not base:
        return None
    for d in sorted(os.listdir(base)):
        if not d.startswith(kind):
            continue
        p = os.path.join(base, d, ident + ".xml")
        if os.path.exists(p):
            return p
        for ext in (".png", ".webp", ".jpg"):
            q = os.path.join(base, d, ident + ext)
            if os.path.exists(q):
                return q
    return None


def colors(name):
    out = {}
    base = res_dir(name, "values")
    if not base:
        return out
    for f in os.listdir(base):
        if not f.endswith(".xml"):
            continue
        try:
            root = ET.parse(os.path.join(base, f)).getroot()
        except ET.ParseError:
            continue
        for c in root.findall("color"):
            n = c.get("name")
            if n:
                out[n] = (c.text or "").strip()
    return out


def norm(color):
    if not color:
        return None
    c = color.strip()
    if c in ("@android:color/transparent", "transparent"):
        return "none"
    if c == "@android:color/black":
        return "#000000"
    if c == "@android:color/white":
        return "#FFFFFF"
    if re.fullmatch(r"#[0-9A-Fa-f]{8}", c):
        return "#" + c[3:]
    if re.fullmatch(r"#[0-9A-Fa-f]{6}", c):
        return c
    if re.fullmatch(r"#[0-9A-Fa-f]{3,4}", c):
        return c
    return c


def resolve(ref, name, colmap):
    if not ref:
        return None
    m = re.fullmatch(r"@(?:android:)?color/(\w+)", ref)
    if m:
        return norm(colmap.get(m.group(1)))
    return norm(ref)


def path_to_svg(el, name, colmap, defs, grad_id):
    d = el.get(A + "pathData")
    if not d:
        return ""
    fill = el.get(A + "fillColor")
    stroke = el.get(A + "strokeColor")
    sw = el.get(A + "strokeWidth")
    cap = el.get(A + "strokeLineCap")
    join = el.get(A + "strokeLineJoin")
    fa = el.get(A + "fillAlpha")
    sa = el.get(A + "strokeAlpha")

    fill_attr = None
    for child in el:
        if child.tag == AAPT + "attr" and child.get("name") == "android:fillColor":
            g = child.find("gradient")
            if g is not None:
                gid = "%s%d" % (grad_id, len(defs))
                kind = g.get(A + "type") or "linear"
                stops = []
                for item in g.findall("item"):
                    off = item.get(A + "offset") or "0"
                    col = norm(item.get(A + "color"))
                    stops.append((off, col))
                stop_svg = "".join(
                    '<stop offset="%s" stop-color="%s"/>' % (o, c) for o, c in stops
                )
                if kind == "radial":
                    cx = g.get(A + "centerX") or "54"
                    cy = g.get(A + "centerY") or "54"
                    r = g.get(A + "gradientRadius") or "60"
                    defs.append(
                        '<radialGradient id="%s" gradientUnits="userSpaceOnUse" '
                        'cx="%s" cy="%s" r="%s">%s</radialGradient>'
                        % (gid, cx, cy, r, stop_svg)
                    )
                else:
                    x1 = g.get(A + "startX") or "0"
                    y1 = g.get(A + "startY") or "0"
                    x2 = g.get(A + "endX") or "108"
                    y2 = g.get(A + "endY") or "108"
                    defs.append(
                        '<linearGradient id="%s" gradientUnits="userSpaceOnUse" '
                        'x1="%s" y1="%s" x2="%s" y2="%s">%s</linearGradient>'
                        % (gid, x1, y1, x2, y2, stop_svg)
                    )
                fill_attr = "url(#%s)" % gid

    if fill_attr is None:
        f = resolve(fill, name, colmap)
        fill_attr = f if f and f != "none" else "none"
    parts = ['<path d="%s" fill="%s"' % (d, fill_attr)]
    if fa:
        parts.append(' fill-opacity="%s"' % fa)
    if stroke:
        s = resolve(stroke, name, colmap)
        if s and s != "none":
            parts.append(' stroke="%s"' % s)
            parts.append(' stroke-width="%s"' % (sw or "1"))
            if cap:
                parts.append(' stroke-linecap="%s"' % cap)
            if join:
                parts.append(' stroke-linejoin="%s"' % join)
            if sa:
                parts.append(' stroke-opacity="%s"' % sa)
    parts.append("/>")
    return "".join(parts)


def vector_body(path, name, colmap, defs, gid):
    try:
        root = ET.parse(path).getroot()
    except ET.ParseError:
        return "", 108, 108
    vw = root.get(A + "viewportWidth") or "108"
    vh = root.get(A + "viewportHeight") or "108"
    out = []

    def walk(node, prefix):
        for ch in node:
            if ch.tag == "path":
                out.append(prefix + path_to_svg(ch, name, colmap, defs, gid))
            elif ch.tag == "group":
                tx = ch.get(A + "translateX") or "0"
                ty = ch.get(A + "translateY") or "0"
                sx = ch.get(A + "scaleX") or "1"
                sy = ch.get(A + "scaleY") or "1"
                tr = 'transform="translate(%s,%s) scale(%s,%s)"' % (tx, ty, sx, sy)
                inner = []
                walk(ch, "")
                out.append('<g %s>%s</g>' % (tr, "".join(inner)))

    walk(root, "")
    return "".join(out), float(vw), float(vh)


def shape_bg(path):
    """<shape> background with a linear gradient -> colour pair."""
    try:
        root = ET.parse(path).getroot()
    except ET.ParseError:
        return None
    g = root.find("gradient")
    if g is None:
        return None
    start = norm(g.get(A + "startColor"))
    end = norm(g.get(A + "endColor"))
    if not start or not end:
        return None
    return start, end


def build(slug, name):
    man = find_res(name, "mipmap-anydpi", "ic_launcher")
    if not man:
        return None, "no adaptive icon"
    root = ET.parse(man).getroot()
    bg_el = root.find("background")
    fg_el = root.find("foreground")
    colmap = colors(name)
    defs = []
    body = []

    # background
    bg_svg = None
    if bg_el is not None:
        ref = bg_el.get(A + "drawable") or ""
        m = re.fullmatch(r"@(?:android:)?color/(\w+)", ref)
        if m:
            c = norm(colmap.get(m.group(1))) or ("#000000" if m.group(1) == "black" else None)
            if c:
                bg_svg = '<rect width="108" height="108" fill="%s"/>' % c
        elif ref.startswith("@drawable/"):
            p = find_res(name, "drawable", ref.split("/")[-1])
            if p and p.endswith(".xml"):
                try:
                    tag = ET.parse(p).getroot().tag
                except ET.ParseError:
                    tag = ""
                if tag == "vector":
                    b, _, _ = vector_body(p, name, colmap, defs, "bg")
                    bg_svg = b
                elif tag == "shape":
                    pair = shape_bg(p)
                    if pair:
                        gid = "bgg"
                        defs.append(
                            '<linearGradient id="%s" x1="0" y1="0" x2="1" y2="1">'
                            '<stop offset="0" stop-color="%s"/>'
                            '<stop offset="1" stop-color="%s"/></linearGradient>'
                            % (gid, pair[0], pair[1])
                        )
                        bg_svg = '<rect width="108" height="108" fill="url(#%s)"/>' % gid
            elif p:
                return None, "raster background"
    if bg_svg is None:
        bg_svg = '<rect width="108" height="108" fill="#101114"/>'

    # foreground
    fg_svg = ""
    if fg_el is not None:
        ref = fg_el.get(A + "drawable") or ""
        if ref.startswith("@drawable/"):
            p = find_res(name, "drawable", ref.split("/")[-1])
            if p and p.endswith(".xml"):
                fg_svg, _, _ = vector_body(p, name, colmap, defs, "fg")
            elif p:
                return None, "raster foreground"

    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" '
        'width="512" height="512" role="img">'
        + ("<defs>%s</defs>" % "".join(defs) if defs else "")
        + '<clipPath id="tile"><rect width="108" height="108" rx="25"/></clipPath>'
        + '<g clip-path="url(#tile)">'
        + bg_svg
        + fg_svg
        + "</g></svg>"
    )
    return svg, None


def main():
    os.makedirs(OUT, exist_ok=True)
    ok, skipped = [], []
    for slug, name in PROJECTS.items():
        svg, err = build(slug, name)
        if svg is None:
            skipped.append((slug, err))
            continue
        with open(os.path.join(OUT, slug + ".svg"), "w", encoding="utf-8") as f:
            f.write(svg)
        ok.append(slug)
    print("icons:", ", ".join(ok))
    for s, e in skipped:
        print("skipped:", s, "-", e)


if __name__ == "__main__":
    main()
