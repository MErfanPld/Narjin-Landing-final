"""Regenerate local Material Symbols with fonttools[woff] after adding icons."""
from pathlib import Path
import re
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

font = TTFont('node_modules/material-symbols/material-symbols-outlined.woff2')
names = set()
for root in ('app', 'lib'):
    for path in Path(root).rglob('*.ts*'):
        names.update(re.findall(r'\b[a-z][a-z0-9_]+\b', path.read_text()))
options = subset.Options()
options.layout_closure = False
sub = subset.Subsetter(options)
sub.populate(glyphs=names.intersection(font.getGlyphOrder()), text='abcdefghijklmnopqrstuvwxyz_0123456789')
sub.subset(font)
instantiateVariableFont(font, dict(FILL=0, wght=400, GRAD=0, opsz=24), inplace=True)
font.save('app/fonts/symbols.woff2')
