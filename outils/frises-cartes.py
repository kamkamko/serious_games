#!/usr/bin/env python3
"""Fabrique frises-cartes-france.js et frises-cartes-monde.js.

Sources (domaine public) : Natural Earth, https://www.naturalearthdata.com
  https://naturalearth.s3.amazonaws.com/10m_cultural/ne_10m_admin_1_states_provinces.zip
  https://naturalearth.s3.amazonaws.com/50m_cultural/ne_50m_admin_0_countries.zip
  https://naturalearth.s3.amazonaws.com/10m_cultural/ne_10m_populated_places.zip
  https://naturalearth.s3.amazonaws.com/10m_physical/ne_10m_rivers_lake_centerlines.zip
Usage : pip install shapely pyshp pyproj ; npm i mapshaper ; python3 frises-cartes.py DOSSIER_NE CHEMIN_MAPSHAPER SORTIE
Les provinces qui ont toujours la même histoire sont fondues en un seul morceau (un « atome »).
Le jeu recolle ensuite les atomes d'une même zone en retirant les frontières communes."""
import json, os, re, subprocess, sys, tempfile, unicodedata
from collections import OrderedDict, defaultdict
import shapefile
from pyproj import Transformer
from shapely.geometry import shape, mapping, Polygon, box, LineString, MultiPolygon
from shapely.ops import transform, unary_union, polylabel
from shapely.affinity import translate
from shapely import make_valid

ici = os.path.dirname(os.path.abspath(__file__))
defs = {}
exec(open(os.path.join(ici, 'frises-definitions.py'), encoding='utf-8').read(), defs)
NE, MAPSHAPER, SORTIE = sys.argv[1:4]
lire = lambda d, n: shapefile.Reader(os.path.join(NE, d, n), encoding='utf-8')

# ---------- Les provinces ----------
RHIN = [(6.1, 51.95), (6.25, 51.82), (6.45, 51.72), (6.6, 51.65), (6.72, 51.45), (6.76, 51.23), (6.97, 50.94), (7.1, 50.73), (7.2, 50.63), (7.42, 50.45), (7.6, 50.36), (7.65, 50.2), (7.72, 50.08), (7.9, 49.97), (8.27, 50.01), (8.36, 49.8), (8.47, 49.5), (8.4, 49.2), (8.23, 48.9)]
OUEST_RHIN = Polygon(RHIN + [(3, 48.8), (3, 52.6)])
DANUBE = Polygon([(9.5, 48.3), (10, 48.4), (10.8, 48.7), (11.4, 48.76), (12.1, 49.02), (12.9, 48.85), (13.46, 48.57), (14.5, 48.5), (14.5, 47), (9.5, 47)])
PALATINAT = Polygon([(7.3, 49), (7.3, 49.6), (7.75, 49.95), (7.9, 50.05), (9, 50.1), (9, 48.8), (7.3, 48.8)])
VAR = Polygon([(7.2, 43.4), (7.2, 43.66), (7.17, 43.86), (6.9, 43.95), (6.5, 43.9), (6.5, 43.4)])
BEARN = Polygon([(-1.25, 42.5), (-1.25, 43.8), (0.3, 43.8), (0.3, 42.5)])
COUPES = {  # province : [(polygone, nom de la partie dedans)], puis le nom du reste
    ('DEU', 'NW'): ([(OUEST_RHIN, 'NWe')], 'NWw'),
    ('DEU', 'RP'): ([(OUEST_RHIN.intersection(PALATINAT), 'RPs'), (OUEST_RHIN, 'RPn')], 'RPw'),
    ('DEU', 'BY'): ([(DANUBE, 'BYs')], 'BYn'),
    ('FRA', '06'): ([(VAR, '06w')], '06e'),
    ('FRA', '64'): ([(BEARN, '64e')], '64w'),
}
ALIAS = {'DEU.RPe': ['DEU.RPn', 'DEU.RPs']}
RENOMME = {'KAB': 'KAZ', 'KAS': 'IND', 'CYN': 'CYP', 'SOL': 'SOM', 'USG': 'CUB', 'ESB': 'CYP', 'WSB': 'CYP', 'MAF': 'FRA', 'BLM': 'FRA'}
unites = []
def surface(g):
    g = make_valid(g)
    return g if g.geom_type in ('Polygon', 'MultiPolygon') else unary_union([x for x in g.geoms if x.geom_type in ('Polygon', 'MultiPolygon')])
for sr in lire('ne_10m_admin_1_states_provinces', 'ne_10m_admin_1_states_provinces').iterShapeRecords():
    a, iso = sr.record['adm0_a3'], (sr.record['iso_3166_2'] or '')
    if a in ('ATA',): continue
    if iso in ('UA-43', 'UA-40'): a = 'UKR'
    code, g = iso.split('-', 1)[-1], surface(shape(sr.shape.__geo_interface__))
    morceaux = [(code, g)]
    if (a, code) in COUPES:
        parts, reste = COUPES[(a, code)]; morceaux = []
        for poly, nom in parts:
            morceaux.append((nom, surface(g.intersection(poly)))); g = surface(g.difference(poly))
        morceaux.append((reste, g))
    for c, geo in morceaux:
        p = geo.representative_point()
        unites.append({'pays': a, 'code': c, 'g': geo, 'x': p.x, 'y': p.y})
FRANCAIS = re.compile(r'^(\d\d[a-z]?|2A|2B)$')
METROPOLE = lambda u: u['pays'] == 'FRA' and FRANCAIS.match(u['code'])

inconnus = set()
def choisir(expr, monde):
    pris = set()
    for mot in expr.split():
        moins = mot[0] == '-'; m = mot[1:] if moins else mot
        if m[0] == '@':
            s = choisir(defs['GROUPES'][m[1:]], monde)
        else:
            base, _, cond = m.partition(':')
            noms = ALIAS.get(base, [base]); s = set()
            for n in noms:
                pays, _, code = n.partition('.')
                if FRANCAIS.match(n): pays, code = 'FRA', n
                for i, u in enumerate(unites):
                    if u['pays'] != ('FRA' if pays == 'FRM' else pays) or (pays == 'FRM' and not METROPOLE(u)): continue
                    if code and not (u['code'] == code or (len(u['code']) == len(code) + 1 and u['code'][:-1] == code and u['code'][-1].islower())): continue
                    if cond and not eval(cond.replace('&', ' and ').replace('|', ' or '), {}, {'x': u['x'], 'y': u['y']}): continue
                    s.add(i)
            if not s: inconnus.add(mot)
        pris = pris - s if moins else pris | s
    return pris

# ---------- Fabriquer une carte ----------
C = 11  # longitude du centre du planisphère : ainsi, la Sibérie n'est pas coupée
def decaler(g):
    morceaux = [translate(p, 360) if p.centroid.x < C - 180 else p for p in (g.geoms if g.geom_type == 'MultiPolygon' else [g])]
    return surface(unary_union([p.intersection(box(C - 179.99, -90, C + 179.99, 90)) for p in morceaux]))
def nom_court(n): return re.sub(r'[^A-Za-z0-9]', '', unicodedata.normalize('NFD', n))
def fabriquer(nom, etapes, projeter, garder, largeur, seuil, ilots, par_pays, cadre=None, rivieres=(), exclure=()):
    zones = OrderedDict((e, OrderedDict((z, choisir(x, par_pays)) for z, x in d.items())) for e, d in etapes.items())
    signature = {}
    for i, u in enumerate(unites):
        if not garder(u): continue
        s = [RENOMME.get(u['pays'], u['pays']) if par_pays else ('F' if METROPOLE(u) else 'E')]
        for e, d in zones.items():
            s.append(next((z for z in d if z[0] not in '+-_' and i in d[z]), ''))
            s.append(''.join(z for z in d if z[0] in '+-_' and i in d[z]))
        signature[i] = tuple(s)
    ids = {s: k for k, s in enumerate(OrderedDict.fromkeys(signature[i] for i in sorted(signature)))}
    feats = []
    for i, s in signature.items():
        g = unites[i]['g']
        if cadre: g = surface(g.intersection(cadre))
        if g.is_empty: continue
        if par_pays: g = decaler(g)
        feats.append({'type': 'Feature', 'properties': {'a': ids[s]}, 'geometry': mapping(transform(projeter, g))})
    with tempfile.TemporaryDirectory() as t:
        f = os.path.join(t, 'u.json'); o = os.path.join(t, 'o.json')
        json.dump({'type': 'FeatureCollection', 'features': feats}, open(f, 'w'))
        subprocess.run(['node', '--max-old-space-size=6000', MAPSHAPER, f, '-dissolve', 'a', '-simplify', 'weighted', f'interval={seuil}', 'keep-shapes',
                        '-filter-islands', f'min-area={ilots}', 'remove-empty', '-o', o, 'format=topojson', 'quantization=20000'], check=True)
        topo = json.load(open(o))
    kx, ky = topo['transform']['scale']; tx, ty = topo['transform']['translate']
    brut = []
    for arc in topo['arcs']:
        x = y = 0; l = []
        for dx, dy in arc: x += dx; y += dy; l.append((x * kx + tx, y * ky + ty))
        brut.append(l)
    X = [p[0] for l in brut for p in l]; Y = [p[1] for l in brut for p in l]
    x0, x1, y0, y1 = min(X), max(X), min(Y), max(Y); k = largeur / (x1 - x0)
    pt = lambda x, y: (round((x - x0) * k, 1), round((y1 - y) * k, 1))
    arcs, points_arcs = [], []
    for l in brut:
        q = [pt(*p) for p in l]; r = [q[0]]
        for p in q[1:]:
            if p != r[-1]: r.append(p)
        if len(r) == 1: r.append(r[0])
        points_arcs.append(r); d = [round(r[0][0] * 10), round(r[0][1] * 10)]
        for a, b in zip(r, r[1:]): d += [round((b[0] - a[0]) * 10), round((b[1] - a[1]) * 10)]
        arcs.append(d)
    atomes = [[] for _ in ids]; objet = next(iter(topo['objects'].values()))
    for g in objet['geometries']:
        if not g.get('type'): continue
        polys = g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]
        atomes[g['properties']['a']] += [anneau for p in polys for anneau in p]
    def anneau_pts(a):
        r = []
        for i in a:
            q = points_arcs[i] if i >= 0 else points_arcs[~i][::-1]; r += q if not r else q[1:]
        return r
    geo = []
    for an in atomes:
        g = None
        for a in an:
            q = anneau_pts(a)
            if len(set(q)) > 2:
                p = make_valid(Polygon(q)); g = p if g is None else g.symmetric_difference(p)
        geo.append(g)
    sortie = OrderedDict()
    for e, d in zones.items():
        s = OrderedDict()
        for z in d:
            at = sorted({ids[signature[i]] for i in d[z] if i in signature and (z[0] in '+-_' or next(n for n in d if n[0] not in '+-_' and i in d[n]) == z)})
            gs = [geo[a] for a in at if geo[a] is not None]
            if not gs: print('  zone vide', nom, e, z); continue
            u = surface(unary_union([g.buffer(.05) for g in gs])); b = u.bounds
            gros = max(u.geoms, key=lambda q: q.area) if u.geom_type == 'MultiPolygon' else u
            c = polylabel(gros, .5); gb = gros.bounds
            s[z] = [at, [round(v) for v in b], [round(c.x), round(c.y)], [round(v) for v in gb]]
        sortie[e] = s
    h = round((y1 - y0) * k)
    riv = {}
    for sr in lire('ne_10m_rivers_lake_centerlines', 'ne_10m_rivers_lake_centerlines').iterShapeRecords():
        n = sr.record['name_fr'] or sr.record['name']; m = next((r for r in rivieres if r in (n, sr.record['name'], sr.record['name_en'])), None)
        if not m or not sr.shape.points: continue
        g = shape(sr.shape.__geo_interface__)
        if cadre: g = g.intersection(cadre)
        if g.is_empty: continue
        for l in (g.geoms if hasattr(g, 'geoms') else [g]):
            if l.geom_type != 'LineString': continue
            q = [pt(*projeter(*c[:2])) for c in l.coords]
            q = LineString(q).simplify(.6 if par_pays else .8)
            riv.setdefault(m, []).append('M' + 'L'.join(f'{round(a,1):g} {round(b,1):g}' for a, b in q.coords))
    for r in rivieres:
        if r not in riv: print('  rivière absente', r)
    res = OrderedDict(l=largeur, h=h, arcs=arcs, atomes=atomes, zones=sortie, rivieres={r: ''.join(v) for r, v in riv.items()})
    versecran = lambda lon, lat: pt(*projeter(lon, lat))
    return res, ids, geo, versecran

ecrire = lambda f, n, d, note: open(os.path.join(SORTIE, f), 'w', encoding='utf-8').write(f'/* {note}\n * Fichier fabriqué par outils/frises-cartes.py : ne pas le modifier à la main.\n * Fond de carte : Natural Earth (domaine public). */\nconst {n} = {json.dumps(d, ensure_ascii=False, separators=(",", ":"))};\n')

def lieux(liste, vers): return {n: list(vers(*p)) for n, p in liste.items()}
# France : conique de Lambert centrée sur le pays
lcc = Transformer.from_crs('EPSG:4326', '+proj=lcc +lat_1=44 +lat_2=49 +lat_0=46.5 +lon_0=3 +units=km', always_xy=True).transform
CADRE = Polygon([(x / 2, 33) for x in range(-40, 67)] + [(x / 2, 62) for x in range(66, -41, -1)])
fr, ids, geo, vers = fabriquer('france', defs['FRANCE'], lcc, lambda u: u['g'].intersects(CADRE), 1700, 3.2, 60, False, CADRE, ('Seine', 'Loire', 'Garonne', 'Rhône', 'Rhin', 'Meuse'))
fr['france'] = [k for s, k in ids.items() if s[0] == 'F']
hexa = unary_union([geo[k].buffer(.05) for k in fr['france'] if geo[k] is not None]).bounds
fr['vues'] = {'hexagone': [round(v) for v in hexa]}
fr['lieux'] = lieux(defs['LIEUX_FRANCE'], vers)
ecrire('frises-cartes-france.js', 'CARTE_FRANCE', fr, 'Les cartes de la frise du territoire français.')
# Monde : projection Natural Earth
ne = Transformer.from_crs('EPSG:4326', f'+proj=natearth +lon_0={C} +units=km', always_xy=True).transform
def monde(x, y, z=None):
    import numpy as np
    x = np.asarray(x, float); x = np.where(x < C - 180, x + 360, x); x = np.clip(x, C - 179.99, C + 179.99)
    r = ne(x, np.asarray(y, float)); return (r[0], r[1]) if np.ndim(r[0]) else (float(r[0]), float(r[1]))
mo, ids, geo, vers = fabriquer('monde', defs['MONDE'], monde, lambda u: True, 1000, 17, 1500, True, None, ('Nil', 'Tigris', 'Euphrates', 'Indus', 'Huang', 'Chang Jiang', 'Yangtze', 'Ganges', 'Mississippi', 'Amazonas', 'Niger'))
pays = {}
noms = {r['ADM0_A3']: r for r in lire('ne_50m_admin_0_countries', 'ne_50m_admin_0_countries').iterRecords()}
caps = {}
for sr in lire('pp', 'ne_10m_populated_places').iterShapeRecords():
    r = sr.record
    if r['ADM0CAP'] == 1 and r['FEATURECLA'] == 'Admin-0 capital': caps.setdefault(r['ADM0_A3'], (r['NAME_FR'] or r['NAME'], sr.shape.points[0]))
for s, k in ids.items(): pays.setdefault(s[0], []).append(k)
mo['pays'] = {}
for a, l in sorted(pays.items()):
    n = noms.get(a)
    if not n: continue
    g = [geo[k] for k in l if geo[k] is not None]
    if not g: continue
    u = surface(unary_union([x.buffer(.05) for x in g])); gros = max(u.geoms, key=lambda q: q.area) if u.geom_type == 'MultiPolygon' else u; c = polylabel(gros, .3)
    cap = caps.get(a)
    mo['pays'][a] = [n['NAME_FR'], n['CONTINENT'], l, [round(v) for v in gros.bounds], [round(c.x, 1), round(c.y, 1)], cap[0] if cap else '', list(vers(*cap[1])) if cap else None]
mo['vues'] = {'ancien': [round(v) for v in (vers(-14, 0)[0], vers(0, 62)[1], vers(146, 0)[0], vers(0, -3)[1])]}
mo['lieux'] = lieux(defs['LIEUX_MONDE'], vers)
mo['routes'] = {n: [list(vers(*p)) for p in r] for n, r in defs['ROUTES'].items()}
ecrire('frises-cartes-monde.js', 'CARTE_MONDE', mo, 'Les cartes de la frise du monde.')
for d, n in ((fr, 'france'), (mo, 'monde')): print(n, d['l'], d['h'], 'arcs', len(d['arcs']), 'atomes', len(d['atomes']))
print('sélections vides :', sorted(inconnus))
