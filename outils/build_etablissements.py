# Construit etablissements.json : tous les établissements que l'on peut choisir dans le parcours Erasmus
# (lycées, CFA, écoles et universités de Parcoursup et d'Onisep, établissements de la charte Erasmus, établissements d'où des élèves sont partis).
# Usage (après build_erasmus.py) : python -X utf8 outils/build_etablissements.py fr_learners.csv eche.xlsx   depuis le dossier du site
# Sortie : [nom, ville, lat, lon, numéros dans erasmus.json (S), charte 0/1, site web, départs toutes mobilités « ES12 IT5 »]
import csv, json, re, sys, collections, unicodedata, warnings
import openpyxl
warnings.filterwarnings('ignore')
src, eche = sys.argv[1:3]
J = lambda f: json.load(open(f, encoding='utf8'))
def nrm(s):
    s = unicodedata.normalize('NFD', str(s or '').replace('œ', 'oe')).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()
def city(c):
    c = re.sub(r'\b(cedex|cdx|arrondissement|ceddex)\b.*$', '', nrm(c)); c = re.sub(r'\b\d+(er|e|eme)?\b', '', c)
    c = re.sub(r'\bst\b', 'saint', c); c = re.sub(r'\bste\b', 'sainte', c); return ' '.join(c.split())
def same(a, b):
    if a == b: return True
    if len(a) > len(b): a, b = b, a
    return len(a) >= 5 and a not in ('saint', 'sainte') and b.startswith(a + ' ')
GEN = set('''lycee lycees general generale et technologique technologiques polyvalent polyvalente professionnel professionnelle professionnels prive privee privees public publique lgt lpo lp lt lg lgp lpp lppr
lptr sep seg legt legta eplefpa epl epla agricole agricoles d de du des la le les l a au aux en sur ogec organisme gestion association ass asso assoc enseignement catholique etablissement site campus metiers metier
ensemble scolaire sous contrat etat ens sup superieur superieurs superieure enseignements section apprentissage cfa ifsi cfai ecole ecoles institut institution formation formations centre hospitalier soins infirmiers rentree septembre fevrier
fondation groupe the college mixte regional regionale national nationale nationales unite antenne pole post bac ufa cite cfppa annexe ch chu chi iut i u t'''.split())
def core(n, c): return frozenset(w for w in nrm(n).split() if w not in GEN and w not in c.split())
def typ(n):
    n = ' ' + nrm(n) + ' '
    if re.search(r' (ifsi|ifas|soins infirmiers|infirmiere?s?) ', n): return 'i'
    if re.search(r' (iut|i u t|universites?|univ|faculte|ufr|inspe) ', n): return 'u'
    if re.search(r' (lycee|lgt|lpo|lp|lt|lg|legta?|eplefpa|lppr?|epl) ', n): return 'l'
    if re.search(r' (cfa|cfai) ', n): return 'c'
    if re.search(r' college ', n): return 'x'
    return ''
E, IX = [], collections.defaultdict(list)
def find(n, c):
    t, k = typ(n), core(n, c); best = None
    if t == 'x': return None
    for i in IX[c.split(' ')[0] if c else '']:
        e = E[i]
        if not same(e['c'], c): continue
        if nrm(e['n']) == nrm(n): return e
        if t == 'i' and t == e['t'] and (not k or not e['k']): best = best or (0, e); continue
        if not k or not e['k'] or (t != e['t'] and t and e['t']): continue
        if k == e['k'] or (t in 'lci' and t == e['t'] and (k < e['k'] or e['k'] < k) and max(map(len, k & e['k'])) > 3):
            sc = len(k & e['k']) * 10 - abs(len(k) - len(e['k'])) + (5 if k == e['k'] else 0)
            if not best or sc > best[0]: best = (sc, e)
    return best and best[1]
def add(n, v, la=None, lo=None):
    c = city(v); e = dict(n=n.strip(), v=v, c=c, la=la, lo=lo, k=core(n, c), t=typ(n), s=set(), ch=0, w='', p=collections.Counter())
    IX[c.split(' ')[0] if c else ''].append(len(E)); E.append(e); return e
def propre(n):
    n = re.sub(r'\s*\([^()]*- ?\w{2,3}\)?\s*$', '', n).strip(); n = re.sub(r'(?i)\s*-\s*rentrée en .*$', '', n); n = re.sub(r'^SITE-OF-', '', n)
    if n.upper() == n and len(n) > 8 and ' ' in n: n = re.sub(r"(?<![\w'])(De|Du|Des|La|Le|Les|Et|En|Au|Aux)\b", lambda m: m[0].lower(), n.title()); n = re.sub(r"\b([LD])'", r"\1'", n); n = n.replace('Cfa', 'CFA').replace('Ifsi', 'IFSI').replace('Lycee', 'Lycée')
    n = re.sub(r'\s*\((\d{2,3}|2[AB])\)$', '', n)
    for x, y in {'Universite': 'Université', 'universite': 'université', 'Lycee': 'Lycée', 'lycee': 'lycée', 'General': 'Général', 'Ecole': 'École', 'Saint Exupery': 'Saint-Exupéry'}.items(): n = re.sub(r'\b' + x + r'\b', y, n)
    return n[:1].upper() + n[1:]
# 1. Parcoursup, puis Onisep (noms parfois coupés à 48 caractères : on ne garde que les autres)
for L in (J('parcoursup.json')['E'], J('formations.json')['E']):
    for n, v, la, lo in (x[:4] for x in L):
        if la is None or (nrm(n)[:1] == ''): continue
        coupe = len(n) >= 47 and L is not E and not n.endswith(')')
        n = propre(n)
        if not find(n, city(v)) and not coupe: add(n, v, la, lo)
print('Parcoursup + Onisep', len(E))
VIL = {}
for l in open('communes.txt', encoding='utf8'):
    f = l.split('|')
    if len(f) > 4: VIL.setdefault(city(f[0]), (float(f[3]), float(f[4]), f[0]))
def lieu(v):
    c = city(v)
    if c in VIL: return VIL[c]
    for k, x in VIL.items():
        if same(k, c): return x
# 2. charte Erasmus
ws = openpyxl.load_workbook(eche, read_only=True).worksheets[0]; h = None; nc = nm = 0
for r in ws.iter_rows(values_only=True):
    if h is None:
        if r and 'Legal Name' in r: h = {x: i for i, x in enumerate(r) if x}
        continue
    if not r or r[h['Country Cd']] != 'FR': continue
    nc += 1; n, v = str(r[h['Legal Name']]), str(r[h['City']] or ''); e = find(n, city(v))
    if e: nm += 1
    else:
        g = lieu(v); m = propre(re.sub(r'(?i)^(ogec|organisme de gestion (du|de la|de l.)?)\s*', '', n)); e = add(m, g[2] if g else propre(v), *(g[:2] if g else (None, None)))
    e['ch'] = 1; w = re.sub(r'^https?://', '', str(r[h['Website Url']] or '').strip()).rstrip('/')
    if re.fullmatch(r'[\w.-]+\.[a-z]{2,}(/[\w./-]*)?', w): e['w'] = w
print('charte', nc, 'déjà connus', nm, 'total', len(E))
# 3. établissements avec des départs connus
ER = J('erasmus.json'); nm = 0
for i, x in enumerate(ER['S']):
    if not x[0]: continue
    e = find(x[0], city(x[1]))
    if e: nm += 1
    else: g = lieu(x[1]); e = add(x[0], x[1], *(g[:2] if g else (x[3:5] or (None, None))))
    e['s'].add(i)
print('S', len(ER['S']), 'déjà connus', nm, 'total', len(E))
# composantes qui portent le nom de leur université
U = [(nrm(e['n']), e) for e in E if e['s'] and nrm(e['n']).startswith('universite ') and len(nrm(e['n'])) > 14]
for e in E:
    if not e['s'] and e['t'] == 'u':
        c = [u for k, u in U if re.search(r'\b' + k + r'\b', nrm(e['n']))]
        if c: u = max(c, key=lambda u: len(u['n'])); e['s'] |= u['s']; e['ch'] = u['ch']; e['w'] = e['w'] or u['w']
# 4. pays, toutes mobilités comprises (stages et voyages de classe)
memo = {}
for r in csv.reader(open(src, encoding='utf8')):
    if len(r) < 13 or nrm(r[8]) == '': continue
    k = (r[8], r[7])
    if k not in memo: memo[k] = find(r[8], city(r[7]))
    cc = r[9].split(' - ')[0].strip()
    if memo[k] and cc != 'FR': memo[k]['p'][cc] += int(float(r[12] or 1))
out = []
for e in E:
    if e['la'] is None: continue
    p = ' '.join(f'{c}{n}' for c, n in e['p'].most_common(6)); out.append([e['n'], e['v'], round(e['la'], 3), round(e['lo'], 3), sorted(e['s']), e['ch'], e['w'], p])
json.dump(out, open('etablissements.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print('écrits', len(out), 'avec séjours', sum(1 for o in out if o[4]), 'avec charte', sum(o[5] for o in out), 'avec pays', sum(1 for o in out if o[7]))
for o in out:
    if re.match('(?i)brive|tulle|égletons|ussel', o[1]): print(o)
import random; random.seed(3)
for o in random.sample([o for o in out if o[5]], 14): print('CH', o)
