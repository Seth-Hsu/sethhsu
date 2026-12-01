"""Upgrade the maps in a downloaded atlas-enabled FC ZIP. Preserve the host app and its content store."""
import argparse,gzip,hashlib,json,re
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED,ZIP_STORED

def build(baseline,output):
    here=Path(__file__).resolve().parent
    source=here.parents[1]
    oldprefix='atlas-static/'
    homepattern='(0,u.jsxs)(`section`,{className:`research-atlas section-frame`'
    types={'.svg':'image/svg+xml','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8','.json':'application/json'}
    changes={'serve-atlas.mjs':(here/'serve-atlas.mjs').read_bytes(),'home-section.mjs':(here/'home-section.mjs').read_bytes()}
    with ZipFile(baseline) as src:
        manifest=json.loads(src.read(oldprefix+'manifest.json'))
        hosts=[n for n in src.namelist() if re.fullmatch(r'dist/server/_next/static/page-[^/]+\.js',n) and homepattern.encode() in src.read(n)]
        if len(hosts)!=1: raise ValueError('Could not identify unique home-page React component')
        hp=hosts[0];home=src.read(hp).decode()
        if 'renderAtlasHome(' not in home:
            home='import {renderAtlasHome} from "../../../../home-section.mjs";\n'+home.replace(homepattern,'renderAtlasHome(u),'+homepattern,1)
        changes[hp]=home.encode()
        for folder in ['usaciv','chinaciv','worldciv','api/maps']:
            for f in sorted((source/folder).rglob('*')):
                if not f.is_file() or f.suffix not in types: continue
                key='/'+f.relative_to(source).as_posix()
                raw=f.read_bytes()
                if manifest.get(key,{}).get('sha256')==hashlib.sha256(raw).hexdigest(): continue
                name=oldprefix+key[1:];changes[name]=raw
                record={'mime':types[f.suffix],'sha256':hashlib.sha256(raw).hexdigest()}
                if len(raw)>2048:
                    changes[name+'.gz']=gzip.compress(raw,mtime=0);record['gzip']=True
                manifest[key]=record
        changes[oldprefix+'manifest.json']=json.dumps(manifest).encode()
        with ZipFile(output,'x',ZIP_DEFLATED) as out:
            for item in src.infolist():
                if item.filename not in changes: out.writestr(item,src.read(item))
            for name,body in changes.items():out.writestr(name,body,ZIP_STORED if name.endswith('.gz') else ZIP_DEFLATED)
    with ZipFile(output) as z:
        if z.testzip():raise ValueError('Corrupt FC archive')
    print(f'{len(manifest)} map and API resources')
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('baseline',type=Path);parser.add_argument('output',type=Path);args=parser.parse_args();build(args.baseline,args.output)
