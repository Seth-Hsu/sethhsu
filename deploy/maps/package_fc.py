"""Add only the public map routes and static assets to a downloaded current Aliyun FC ZIP."""
import argparse
import gzip
import hashlib
import json
import tempfile
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED

cli = argparse.ArgumentParser(description=__doc__)
cli.add_argument("baseline", type=Path)
cli.add_argument("output", type=Path)
args = cli.parse_args()
source = Path(__file__).resolve().parents[2]
adapter = Path(__file__).with_name("serve-atlas.mjs")
marker = "if(url.pathname==='/healthz')return reply(200,'ok');"
mime = {".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8",
        ".css":"text/css; charset=utf-8", ".json":"application/json", ".zip":"application/zip",
        ".png":"image/png", ".txt":"text/plain; charset=utf-8"}

def collect():
    assets = []
    for folder in ("usaciv", "chinaciv"):
        root = source / folder
        if not (root / "index.html").is_file():
            raise ValueError(f"Missing {folder}/index.html")
        for f in sorted(root.rglob("*")):
            if f.is_file() and not any(part.startswith(".") for part in f.relative_to(root).parts):
                media = "text/plain" if f.name == "LICENSE" else mime[f.suffix]
                assets.append((f.relative_to(source).as_posix(), f, media))
    return assets

with ZipFile(args.baseline) as baseline:
    code = baseline.read("index.mjs").decode()
    if code.count(marker) != 1 or "serveAtlas" in code:
        raise ValueError("FC entry differs from expected site version. Review this package before editing.")
    assets = collect()
    entry = "import { serveAtlas } from './serve-atlas.mjs';\n" + code.replace(marker, marker+"\n const mapPage=await serveAtlas(url,method,headers); if(mapPage)return mapPage;")
    with tempfile.TemporaryDirectory(dir=args.output.parent) as temporary:
        target = Path(temporary) / "build.zip"
        with ZipFile(target,"w",ZIP_DEFLATED) as out:
            for info in baseline.infolist():
                if info.filename.startswith("atlas-static/") or info.filename == "serve-atlas.mjs":
                    raise ValueError("Baseline already includes map resources")
                out.writestr(info, entry.encode() if info.filename=="index.mjs" else baseline.read(info))
            out.write(adapter,"serve-atlas.mjs")
            manifest = {}
            for path, f, media in assets:
                raw = f.read_bytes()
                record = {"mime":media,"sha256":hashlib.sha256(raw).hexdigest()}
                out.writestr("atlas-static/"+path,raw)
                if len(raw)>2048 and (media.startswith("text/") or media=="application/json"):
                    out.writestr("atlas-static/"+path+".gz",gzip.compress(raw,mtime=0),ZIP_STORED)
                    record["gzip"]=True
                manifest["/"+path]=record
            out.writestr("atlas-static/manifest.json",json.dumps(manifest))
        with ZipFile(target) as built:
            if built.testzip() is not None: raise IOError("FC archive failed CRC verification")
        # Link atomically, including when multiple callers choose the same output name.
        import os
        os.link(target, args.output)
print(f"{len(assets)} public map files added to {args.output}")
