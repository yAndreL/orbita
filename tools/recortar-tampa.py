"""Recorta de novo o bocal da tampa com um contorno liso e regrava public/modelos/tampa.{json,bin}.

O corte antigo seguia as arestas dos triângulos (serrilhado, com frestas). Aqui cada triângulo do
painel é dividido exatamente no contorno: a parte de fora fica na tampa, a de dentro na plaqueta.
Uso: python tools/recortar-tampa.py   (precisa de numpy, shapely e mapbox_earcut)
Rodar duas vezes dá o mesmo resultado: tampa e plaqueta são unidas antes do corte.
"""
import json
from pathlib import Path
import numpy as np
import mapbox_earcut as earcut
from shapely.geometry import Polygon
from shapely.prepared import prep

DIR = Path(__file__).resolve().parent.parent / 'public' / 'modelos'
man = json.loads((DIR / 'tampa.json').read_text(encoding='utf-8'))
buf = (DIR / 'tampa.bin').read_bytes()

def ler(nome):
    p = man['partes'][nome]
    n = p['pos'][1]
    pos = np.frombuffer(buf, np.float32, n * 3, p['pos'][0]).reshape(-1, 3)
    nor = np.frombuffer(buf, np.float32, n * 3, p['nor']).reshape(-1, 3)
    return pos, nor, np.frombuffer(buf, np.uint32, p['idx'][1], p['idx'][0]).reshape(-1, 3)

# contorno do bocal em [x, z]: reto perto do rebite, cantos redondos e fundo em meia elipse
MEIA, PERTO, CANTO, MEIO, LONGE = 0.106, 0.070, 0.030, 0.125, 0.192
def contorno():
    a = np.linspace(0, np.pi / 2, 10)
    canto = [(MEIA - CANTO + CANTO * np.sin(t), PERTO + CANTO - CANTO * np.cos(t)) for t in a]
    b = np.linspace(0, np.pi, 41)
    fundo = [(MEIA * np.cos(t), MEIO + (LONGE - MEIO) * np.sin(t)) for t in b]
    return canto + fundo + [(-x, z) for x, z in reversed(canto)]
C = contorno()
furo = Polygon(C)
perto = prep(furo.buffer(1e-6))
dentro = prep(furo.buffer(-1e-6))

pt, nt, it = ler('tampa')
pp, np_, ip = ler('plaqueta')
P = np.concatenate([pt, pp]); N = np.concatenate([nt, np_]); I = np.concatenate([it, ip + len(pt)])

novos = {'fora': [[], [], []], 'dentro': [[], [], []]}
def guarda(onde, pos, nor):
    p, n, i = novos[onde]
    base = len(p)
    p.extend(pos); n.extend(nor); i.extend(range(base, base + len(pos)))

for tri in I:
    v, n = P[tri], N[tri]
    xz = v[:, [0, 2]].astype(float)
    # só o painel é cortado; a aba e a borda da lata não chegam perto do contorno
    t = Polygon(xz)
    if not t.is_valid or t.area < 1e-12 or not perto.intersects(t):
        guarda('fora', v, n); continue
    if dentro.contains(t):
        guarda('dentro', v, n); continue
    (x0, z0), (x1, z1), (x2, z2) = xz
    det = (z1 - z2) * (x0 - x2) + (x2 - x1) * (z0 - z2)
    sinal = np.sign((x1 - x0) * (z2 - z0) - (x2 - x0) * (z1 - z0))
    for onde, parte in (('fora', t.difference(furo)), ('dentro', t.intersection(furo))):
        for g in getattr(parte, 'geoms', [parte]):
            if g.geom_type != 'Polygon' or g.area < 1e-12: continue
            pts = np.array(g.exterior.coords[:-1])
            for k in earcut.triangulate_float64(pts, np.array([len(pts)], np.uint32)).reshape(-1, 3):
                q = pts[k]
                s = np.sign((q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1]))
                if s != sinal: q = q[::-1]
                a = ((z1 - z2) * (q[:, 0] - x2) + (x2 - x1) * (q[:, 1] - z2)) / det
                b = ((z2 - z0) * (q[:, 0] - x2) + (x0 - x2) * (q[:, 1] - z2)) / det
                w = np.stack([a, b, 1 - a - b], 1)
                m = w @ n; m /= np.linalg.norm(m, axis=1, keepdims=True) + 1e-9
                guarda(onde, w @ v, m)

def soldar(p, n, i):
    chave, idx, pos, nor = {}, [], [], []
    for k in i:
        c = (*np.round(p[k], 5), *np.round(n[k], 2))
        if c not in chave: chave[c] = len(pos); pos.append(p[k]); nor.append(n[k])
        idx.append(chave[c])
    return np.array(pos, np.float32), np.array(nor, np.float32), np.array(idx, np.uint32)

saida, partes = bytearray(), {}
for nome, (p, n, i) in {'tampa': soldar(*novos['fora']), 'plaqueta': soldar(*novos['dentro']), 'aba': tuple(x if k < 2 else x.reshape(-1) for k, x in enumerate(ler('aba')))}.items():
    o = len(saida); saida += p.tobytes(); on = len(saida); saida += n.tobytes(); oi = len(saida); saida += i.tobytes()
    partes[nome] = {'pos': [o, len(p)], 'nor': on, 'idx': [oi, len(i)]}
    print(nome, len(p), 'vértices', len(i) // 3, 'triângulos')
man.update(partes=partes, contorno=[[round(float(x), 5), round(float(z), 5)] for x, z in C], yAbertura=0.2134, dobraZ=PERTO, bolhas=[0, 0.2136, 0.135])
man.pop('rebite', None)
# a lingueta do rebite fica parada; o anel dobra em z = dobra (medidas no arquivo original da aba)
man['aba'] = {'avanco': 0.045, 'sobe': 0.0046, 'dobra': 0.032, 'rasgoDentro': 0.038, 'rasgoFora': 0.058, 'rebiteZ': -0.018, 'curvaIni': 0.006}
(DIR / 'tampa.bin').write_bytes(saida)
(DIR / 'tampa.json').write_text(json.dumps(man, ensure_ascii=False), encoding='utf-8')
