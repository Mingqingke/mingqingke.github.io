#!/usr/bin/env python3
"""从站点源码里收集用到的汉字，裁出只含这些字形的宋体子集。

标题用 Noto Serif SC（常规），正文中文走系统字体；这样既有一致的排印，
又不用为整个 CJK 字库付几 MB 的代价。新增文案后重跑一次即可。
"""
import glob
import os
import re
from fontTools import subset

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "fonts")
SRC = "/usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc"
FONT_INDEX = 2  # Noto Serif CJK SC

CJK = re.compile(r"[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]")
ASCII = "".join(chr(c) for c in range(0x20, 0x7F))


def collect():
    chars = set(ASCII)
    files = glob.glob(os.path.join(ROOT, "src", "**", "*.tsx"), recursive=True)
    files += glob.glob(os.path.join(ROOT, "src", "**", "*.ts"), recursive=True)
    files += [os.path.join(ROOT, "index.html")]
    for f in files:
        with open(f, encoding="utf-8") as fh:
            chars.update(CJK.findall(fh.read()))
    chars.update("　·—…“”‘’《》〈〉、。，；：！？（）【】")
    return "".join(sorted(chars))


def main():
    text = collect()
    os.makedirs(OUT, exist_ok=True)
    target = os.path.join(OUT, "serif-sc.woff2")
    subset.main([
        SRC,
        f"--font-number={FONT_INDEX}",
        f"--output-file={target}",
        "--flavor=woff2",
        "--layout-features=kern,liga,palt",
        "--no-hinting",
        "--desubroutinize",
        f"--text={text}",
    ])
    size = os.path.getsize(target)
    print(f"serif subset: {len(text)} chars -> {size // 1024} KB")


if __name__ == "__main__":
    main()
