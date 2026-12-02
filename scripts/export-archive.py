"""Canlı API'den herkese açık içeriği salt okunur arşive çeker.
Kullanım: python3 scripts/export-archive.py <ui-service.json>
Kişisel veri yazılmaz: yalnız API'nin zaten gösterdiği görünen ad; e-posta, telefon, IP yok.
"""
import json, sys, os, urllib.request, hashlib, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
env = {e['name']: e['value'] for e in json.load(open(sys.argv[1]))['spec']['template']['spec']['containers'][0]['env']}
BASE, SECRET = env['YALINLI_API_BASE_URL'].rstrip('/'), env['YALINLI_API_BFF_SECRET']
OUT = os.path.join(ROOT, 'src/archive'); MEDIA = os.path.join(ROOT, 'public/media')
os.makedirs(OUT, exist_ok=True); os.makedirs(MEDIA, exist_ok=True)

def get(path):
    req = urllib.request.Request(BASE + path, headers={'X-BFF-SECRET': SECRET, 'Accept-Language': 'tr'})
    with urllib.request.urlopen(req, timeout=30) as r: return json.load(r)

def local_image(url):
    clean = url.split('?')[0]
    ext = os.path.splitext(clean)[1].lower() or '.jpg'
    if not re.fullmatch(r'\.(jpe?g|png|webp|gif|avif)', ext): ext = '.jpg'
    name = hashlib.sha256(clean.encode()).hexdigest()[:20] + ext
    path = os.path.join(MEDIA, name)
    if not os.path.exists(path):
        with urllib.request.urlopen(url, timeout=60) as r, open(path, 'wb') as f: f.write(r.read())
    return '/media/' + name

def pick(d, *keys, default=None):
    for k in keys:
        if k in d and d[k] is not None: return d[k]
    return default

feed = get('/v1/feed').get('items', [])
entries = []
for it in feed:
    eid = pick(it, 'id', 'ID')
    e = get(f'/v1/entries/{eid}')
    comments = get(f'/v1/entries/{eid}/comments').get('items', [])
    entries.append({
        'id': eid,
        'type': pick(it, 'type', 'Type', default=''),
        'category': pick(e, 'category', default=pick(it, 'category', 'Category', default='')),
        'status': pick(it, 'status', 'Status', default=''),
        'title': pick(e, 'title', default=''),
        'description': pick(e, 'description', default=''),
        'descriptionPreview': pick(it, 'descriptionPreview', 'DescriptionPreview', default=''),
        'authorDisplay': pick(e, 'authorDisplay', default=''),
        'createdAt': pick(it, 'createdAt', 'CreatedAt', default=''),
        'imageUrls': [local_image(u) for u in (pick(e, 'imageUrls', default=[]) or [])],
        'comments': [{'id': c.get('id'), 'body': c.get('body', ''), 'authorDisplay': c.get('authorDisplay', ''),
                      'createdAt': c.get('createdAt', '')} for c in comments],
    })

petitions = []
for p in get('/v1/petitions').get('items', []):
    petitions.append({'id': p['id'], 'title': p.get('title', ''), 'description': p.get('description', ''),
                      'signatureCount': p.get('signatureCount', 0)})

json.dump({'entries': entries, 'petitions': petitions}, open(os.path.join(OUT, 'data.json'), 'w'), ensure_ascii=False, indent=1)
print(f'{len(entries)} gönderi, {sum(len(e["comments"]) for e in entries)} yorum, {len(petitions)} kampanya, {len(os.listdir(MEDIA))} görsel')
