"""유튜브 채널의 재생목록을 읽어 videos.json을 만듭니다. 읽지 못하면 예전 목록을 그대로 둡니다."""
import json, re, sys, time, urllib.request

CHANNEL = 'https://www.youtube.com/channel/UCh7sRUok7fbbHP2RL6AZHIw'  # @해파밍
LIMIT = 6
# 재생목록 번호를 알면 id, 아직 없으면 이름에 들어갈 말(match)로 찾습니다.
GROUPS = [
    {'key': 'lecture', 'id': 'PLaANmETStZPRqfEkjVbmbwTrjOtNRLIa4'},
    {'key': 'happaming', 'match': r'해파밍'},
    {'key': 'dad', 'match': r'늦게\s*깨달은'},
]
HEAD = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126 Safari/537.36',
        'Accept-Language': 'ko-KR,ko;q=0.9', 'Cookie': 'SOCS=CAI; CONSENT=YES+1'}


def walk(o):
    if isinstance(o, dict):
        yield o
        o = list(o.values())
    if isinstance(o, list):
        for v in o:
            yield from walk(v)


def items(url):
    """페이지에 나온 영상이나 재생목록을 순서대로 [(id, 제목)]"""
    for wait in (15, 45, 0):  # 유튜브가 가끔 빈 쪽을 주므로 잠시 뒤 다시 봅니다
        try:
            html = urllib.request.urlopen(urllib.request.Request(url, headers=HEAD), timeout=30).read().decode()
            m = re.search(r'var ytInitialData = (\{.*?\});</script>', html, re.S)
        except OSError:
            m = None
        if m:
            break
        time.sleep(wait)
    else:
        raise RuntimeError('목록을 찾지 못함: ' + url)
    out = {}
    for o in walk(json.loads(m.group(1))):
        if 'lockupViewModel' in o:
            l = o['lockupViewModel']
            t = l.get('metadata', {}).get('lockupMetadataViewModel', {}).get('title', {}).get('content', '')
            out.setdefault(l.get('contentId'), t)
        elif 'shortsLockupViewModel' in o:
            l = o['shortsLockupViewModel']
            t = l.get('overlayMetadata', {}).get('primaryText', {}).get('content', '')
            out.setdefault(l.get('entityId', '').replace('shorts-shelf-item-', ''), t)
        elif 'playlistVideoRenderer' in o:
            l = o['playlistVideoRenderer']
            out.setdefault(l.get('videoId'), ''.join(r['text'] for r in l.get('title', {}).get('runs', [])))
    return [(i, t) for i, t in out.items() if i and t]


def clean(t):
    return re.sub(r'\s+', ' ', re.sub(r'#\S*', '', t)).strip(' |-') or t


def main():
    lists = items(CHANNEL + '/playlists')
    newest = [i for tab in ('videos', 'shorts') for i, _ in items(f'{CHANNEL}/{tab}')]
    rank = {i: n for n, i in enumerate(newest)}
    data = {}
    for g in GROUPS:
        ids = [g['id']] if 'id' in g else [i for i, t in lists if re.search(g['match'], t)]
        found = {}
        for p in ids:
            for i, t in items('https://www.youtube.com/playlist?list=' + p):
                if re.fullmatch(r'[\w-]{11}', i):
                    found.setdefault(i, clean(t))
        vids = sorted(found.items(), key=lambda v: rank.get(v[0], len(rank)))
        data[g['key']] = {'list': ids[0] if ids else '', 'videos': [{'id': i, 'title': t} for i, t in vids[:LIMIT]]}
    if not data['lecture']['videos']:
        sys.exit('강의 재생목록이 비어 있어 예전 목록을 그대로 둡니다.')
    with open('videos.json', 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print({k: len(v['videos']) for k, v in data.items()})


main()
