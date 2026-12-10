import math, sys
# Uso: python3 gerar.py identidade   (gera os SVGs na pasta indicada)
out = sys.argv[1]

# Pontas: i=0 baixo-direita (3), i=2 baixo-esquerda (4), i=4 cima-esquerda (1), i=6 cima-direita (2)
def star(cx, cy, long, short, extra=None):
    extra = extra or {}
    pts=[]
    for i in range(8):
        r = long + extra.get(i, 0) if i%2==0 else short
        a = math.radians(45+i*45)
        pts.append(f"{cx+math.cos(a)*r:.1f},{cy+math.sin(a)*r:.1f}")
    return " ".join(pts)

# formas da cereja (viewBox 512)
CL = '<circle cx="186" cy="344" r="104"/>'
CR = '<circle cx="334" cy="366" r="98"/>'
LEAF = '<path d="M300 140 C 330 70, 420 50, 470 72 C 450 130, 380 176, 300 140 Z"/>'
STEMS = '<path d="M196 248 C 220 180, 262 140, 300 138 M326 276 C 320 210, 306 170, 300 138" fill="none" stroke-linecap="round"/>'

LONGER = {4: 60, 0: 60}  # alonga as pontas 1 (cima-esquerda) e 3 (baixo-direita)

def emblem(star_on=True, mono=None, only_star=False, star_tf=None):
    s=[]
    if star_on and star_tf:
        s.append(f'<g transform="{star_tf}">')
    if star_on:
        cx,cy=250,212
        xx,xy=cx-38,cy-50  # cruzamento do X um pouco para cima/esquerda; o anel fica em cx,cy
        # X com contorno preto, anel preto com filete laranja e centro brilhante
        s.append(f'<polygon points="{star(xx,xy,262,40,LONGER)}" fill="#0a0a0a" stroke="#0a0a0a" stroke-width="10" stroke-linejoin="round"/>')
        s.append(f'<circle cx="{cx}" cy="{cy}" r="196" fill="none" stroke="#0a0a0a" stroke-width="26"/>')
        s.append(f'<circle cx="{cx}" cy="{cy}" r="196" fill="none" stroke="url(#ring)" stroke-width="10"/>')
        s.append(f'<polygon points="{star(xx,xy,242,26,LONGER)}" fill="url(#spark)"/>')
        # o brilho fica só sobre o laranja das pontas (sem manchar o contorno preto)
        s.append(f'<clipPath id="xfill"><polygon points="{star(xx,xy,242,26,LONGER)}"/></clipPath>')
        s.append(f'<circle cx="{xx}" cy="{xy}" r="83" fill="url(#glow)" clip-path="url(#xfill)"/>')
        # contorno preto da bola só onde ela sai da estrela (não por cima do laranja das pontas)
        s.append(f'<mask id="fora" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1000" height="1000"><rect x="-200" y="-200" width="1000" height="1000" fill="#fff"/><polygon points="{star(xx,xy,242,26,LONGER)}" fill="#000"/></mask>')
        s.append(f'<circle cx="{xx}" cy="{xy}" r="69" fill="#0a0a0a" mask="url(#fora)"/>')
        s.append(f'<circle cx="{xx}" cy="{xy}" r="57.5" fill="url(#core)"/>')
    if star_on and star_tf:
        s.append('</g>')
    if only_star:
        return "".join(s)
    shapes = CL+CR+LEAF
    if mono:
        # vão entre as duas cerejas recortado com máscara (funciona com fundo transparente)
        s.append('<mask id="gap" maskUnits="userSpaceOnUse" x="-20" y="-20" width="560" height="560"><rect x="-20" y="-20" width="560" height="560" fill="#fff"/><circle cx="334" cy="366" r="124" fill="#000"/><ellipse cx="150" cy="300" rx="30" ry="20" transform="rotate(-35 150 300)" fill="#000"/></mask>')
        s.append(f'<g mask="url(#gap)"><g fill="{mono}" stroke="{mono}" stroke-width="30" stroke-linejoin="round">{CL}{LEAF}</g><g stroke="{mono}" stroke-width="44">{STEMS}</g></g>')
        s.append('<mask id="hl" maskUnits="userSpaceOnUse" x="-20" y="-20" width="560" height="560"><rect x="-20" y="-20" width="560" height="560" fill="#fff"/><ellipse cx="300" cy="324" rx="28" ry="18" transform="rotate(-35 300 324)" fill="#000"/></mask>')
        s.append(f'<g fill="{mono}" stroke="{mono}" stroke-width="30" mask="url(#hl)">{CR}</g>')
        return "".join(s)
    def layered(shape, fill, stroke_w=30):
        s.append(f'<g fill="#0a0a0a" stroke="#0a0a0a" stroke-width="{stroke_w}" stroke-linejoin="round">{shape}</g>')
        s.append(f'<g fill="#fff" stroke="#fff" stroke-width="14" stroke-linejoin="round">{shape}</g>')
        s.append(f'<g fill="{fill}">{shape}</g>')
    # cabinho e folha (atrás das cerejas)
    s.append(f'<g stroke="#0a0a0a" stroke-width="44">{STEMS}</g>')
    s.append(f'<g fill="#0a0a0a" stroke="#0a0a0a" stroke-width="30" stroke-linejoin="round">{LEAF}</g>')
    s.append(f'<g stroke="#fff" stroke-width="28">{STEMS}</g>')
    s.append(f'<g fill="#fff" stroke="#fff" stroke-width="14" stroke-linejoin="round">{LEAF}</g>')
    s.append(f'<g stroke="url(#stem)" stroke-width="14">{STEMS}</g>')
    s.append('<g fill="url(#leaf)">'+LEAF+'</g>')
    s.append('<path d="M310 138 C 360 112, 410 92, 455 78" fill="none" stroke="#c9f5a8" stroke-width="6" stroke-linecap="round" opacity=".8"/>')
    # cereja da esquerda, depois a da direita por cima com contorno próprio
    layered(CL, "url(#red)")
    s.append('<ellipse cx="150" cy="300" rx="30" ry="20" transform="rotate(-35 150 300)" fill="#fff" opacity=".9"/>')
    s.append('<circle cx="128" cy="336" r="9" fill="#fff" opacity=".8"/>')
    layered(CR, "url(#red)")
    s.append('<ellipse cx="300" cy="324" rx="28" ry="18" transform="rotate(-35 300 324)" fill="#fff" opacity=".9"/>')
    s.append('<circle cx="279" cy="358" r="8" fill="#fff" opacity=".8"/>')
    return "".join(s)

DEFS='''<defs>
<radialGradient id="red" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff8a98"/><stop offset=".35" stop-color="#ec1c3a"/><stop offset="1" stop-color="#7e0a1c"/></radialGradient>
<linearGradient id="leaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fe36a"/><stop offset=".5" stop-color="#34a547"/><stop offset="1" stop-color="#155c2a"/></linearGradient>
<linearGradient id="stem" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe7a6"/><stop offset="1" stop-color="#c99a3a"/></linearGradient>
<radialGradient id="spark" gradientUnits="userSpaceOnUse" cx="212" cy="162" r="242"><stop offset="0" stop-color="#fff9a0"/><stop offset=".3" stop-color="#ffd21f"/><stop offset=".7" stop-color="#f58a0c"/><stop offset="1" stop-color="#c94f06"/></radialGradient>
<linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb02e"/><stop offset="1" stop-color="#d9590a"/></linearGradient>
<radialGradient id="core"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#fffbd2"/><stop offset=".8" stop-color="#ffec7a"/><stop offset="1" stop-color="#ffe04a"/></radialGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff6a0"/><stop offset="1" stop-color="#ffe14d" stop-opacity="0"/></radialGradient>
</defs>'''

def svg(body, bg=None, vb="-10 -10 532 532"):
    b = f'<rect width="512" height="512" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="512" height="512">{DEFS}{b}{body}</svg>\n'

files = {
  "cereja-tribunal.svg": svg(emblem(True, star_tf="translate(150 150) scale(.55) translate(-250 -212)"), vb="-20 -20 552 552"),
  "estrela.svg": svg(emblem(True, only_star=True), vb="-45 -95 530 530"),
  "cereja-tribunal-sem-estrela.svg": svg(emblem(False)),
  "cereja-tribunal-mono-preto.svg": svg(emblem(False, "#0a0a0a")),
  "cereja-tribunal-mono-branco.svg": svg(emblem(False, "#ffffff")),
}
for n,c in files.items(): open(f"{out}/{n}","w").write(c)
print("ok")
