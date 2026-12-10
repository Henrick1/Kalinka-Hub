# Gera a tipografia "Tribunal Kalinka" em curvas (fonte Ultra, Google Fonts, licença OFL).
# Uso: python3 gerar-tipografia.py Ultra.ttf identidade   (precisa do pacote fonttools)
import sys, re
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

font = TTFont(sys.argv[1]); out = sys.argv[2]
gs = font.getGlyphSet(); cmap = font.getBestCmap(); upm = font["head"].unitsPerEm
hmtx = font["hmtx"]

def word(text, x, y, size, track=0):
    k = size / upm; pen = SVGPathPen(gs); cx = 0
    for ch in text:
        g = cmap[ord(ch)]
        gs[g].draw(TransformPen(pen, (k, 0, 0, -k, x + cx, y)))
        cx += hmtx[g][0] * k + track
    return pen.getCommands(), cx - track

def layered(words):
    # camadas juntas para as duas linhas: todo o preto, depois todo o branco, depois as cores
    # (assim o branco entre as linhas se funde e o preto de uma não passa por cima da outra)
    black = "".join(f'<path d="{d}" fill="#0a0a0a" stroke="#0a0a0a" stroke-width="30" stroke-linejoin="round"/>' for d, _ in words)
    white = "".join(f'<path d="{d}" fill="#fff" stroke="#fff" stroke-width="14" stroke-linejoin="round"/>' for d, _ in words)
    color = "".join(f'<path d="{d}" fill="url(#{g})"/>' for d, g in words)
    return black + white + color

GRAD = '''<linearGradient id="{id}" gradientUnits="userSpaceOnUse" x1="0" y1="{y1}" x2="0" y2="{y2}"><stop offset="0" stop-color="#36a6f0"/><stop offset=".5" stop-color="#0e62c2"/><stop offset="1" stop-color="#06215f"/></linearGradient>'''

def lockup_text(ox, oy, pre="t"):
    # "Tribunal" em cima, "Kalinka" maior embaixo e deslocado para a direita (como no logo do jogo)
    d1, w1 = word("Tribunal", ox, oy + 90, 100, -2)
    d2, w2 = word("Kalinka", ox + 70, oy + 192, 128, -2)
    defs = GRAD.format(id=pre+"1", y1=oy+15, y2=oy+92) + GRAD.format(id=pre+"2", y1=oy+97, y2=oy+194)
    body = layered([(d1, pre+"1"), (d2, pre+"2")])
    return defs, body, max(w1, 70 + w2), 212

def emblem_inner():
    s = open(f"{out}/cereja-tribunal.svg").read()
    vb = re.search(r'viewBox="([^"]+)"', s).group(1)
    inner = s[s.index(">", s.index("<svg")) + 1 : s.rindex("</svg>")]
    return vb, inner

def svg(w, h, defs, body, pad=30):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-pad} {-pad} {w+2*pad} {h+2*pad}" width="{w+2*pad}" height="{h+2*pad}"><defs>{defs}</defs>{body}</svg>\n'

# 1) só a tipografia
defs, body, w, h = lockup_text(0, 0)
open(f"{out}/tipografia.svg", "w").write(svg(round(w), h, defs, body))

# 2) logo horizontal: cereja à esquerda, texto à direita
vb, inner = emblem_inner(); E = 300
defs, body, w, h = lockup_text(E + 10, (E - 212) / 2 + 10, "h")
emb = f'<svg x="0" y="0" width="{E}" height="{E}" viewBox="{vb}">{inner}</svg>'
open(f"{out}/logo-horizontal.svg", "w").write(svg(round(E + 10 + w), E, defs, emb + body))

# 3) logo empilhado: cereja em cima, texto embaixo centralizado
defs0, body0, w0, h0 = lockup_text(0, 0)
E2 = 280; tx = 0; W = round(max(w0, E2))
defs, body, w, h = lockup_text((W - w0) / 2, E2 - 10, "v")
emb = f'<svg x="{(W - E2) / 2 + 40}" y="0" width="{E2}" height="{E2}" viewBox="{vb}">{inner}</svg>'
open(f"{out}/logo-vertical.svg", "w").write(svg(W, E2 - 10 + 212, defs, emb + body))
print("ok", round(w0))
