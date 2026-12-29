"""One-time copy of a public portfolio. Verify each asset against the original files."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
import re, time, urllib.request, zipfile, sys

origin = 'https://anton-trufanov.ratantudu802.chatgpt.site/'
entries = {}
for row in Path('atlas.sha256').read_text().splitlines():
    digest, size, name = row.split()
    assert re.fullmatch(r'(?:art|thumb)/[a-z0-9]+\.(?:webp|gif|mp4)', name)
    assert re.fullmatch('[0-9a-f]{64}', digest) and 0 < int(size) < 9_000_000
    entries[name] = digest, int(size)
assert len(entries) == 788 and sum(info[1] for info in entries.values()) == 227779950

def valid(name, content):
    digest, size = entries[name]
    return len(content) == size and sha256(content).hexdigest() == digest

def install(name, data):
    if not valid(name, data):
        raise ValueError('size or fingerprint mismatch')
    Path(name).write_bytes(data)

def copy_file(name):
    if Path(name).is_file() and valid(name, Path(name).read_bytes()):
        return
    for attempt in range(3):
        try:
            req = urllib.request.Request(origin+name, headers={'User-Agent':'AntonTrufanov-Portfolio-Migration/1.0','Accept-Encoding':'identity'})
            with urllib.request.urlopen(req, timeout=28) as src:
                if src.status != 200 or src.url != origin+name:
                    raise ValueError('unexpected response')
                data = src.read(entries[name][1]+1)
            install(name, data)
            return
        except Exception as exc:
            error = str(exc)[:95]
            if getattr(exc, 'code', 0) in (401,403,404,429):
                break
            if attempt < 2:
                time.sleep(2+attempt*3)
    print('Unavailable', name, error, flush=True)
    return name

if __name__ == '__main__':
    for folder in ('art','thumb'):
        Path(folder).mkdir(exist_ok=True)
    for z in sorted(Path('.').glob('atlas-media-*.zip')):
        with zipfile.ZipFile(z) as packed:
            for f in packed.infolist():
                assert f.filename in entries and f.file_size == entries[f.filename][1]
                install(f.filename, packed.read(f))
    files = [f for f in entries if not Path(f).exists() or not valid(f,Path(f).read_bytes())]
    print(f'{len(entries)-len(files)} verified locally. Copying {len(files)} assets',flush=True)
    missing = []
    if files:
        if copy_file(files[0]):
            sys.exit('The source is unavailable. Import the original media files instead.')
        with ThreadPoolExecutor(max_workers=5) as pool:
            for i, result in enumerate(pool.map(copy_file, files[1:]), 2):
                if result:
                    missing.append(result)
                if i % 75 == 0:
                    print('Processed',i,'of',len(files),flush=True)
                if len(missing) > 12:
                    sys.exit('Source unavailable')
    assert not missing
    assert all(valid(f,Path(f).read_bytes()) for f in entries)
    print('Verified all 788 files against the original portfolio',flush=True)
