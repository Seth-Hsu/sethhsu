import { readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
const root = new URL('./atlas-static/',import.meta.url);
const files = new Map(Object.entries(JSON.parse(readFileSync(new URL('manifest.json',root),'utf8'))));
export async function serveAtlas(url, method, inputHeaders){
  if (!/^\/(usaciv|chinaciv|worldciv|api\/maps)(\/|$)/.test(url.pathname)) return null;
  const headers={'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'strict-origin-when-cross-origin','Cache-Control':'public, max-age=0, must-revalidate'};
  if(!['GET','HEAD'].includes(method))return {statusCode:405,headers:{...headers,Allow:'GET, HEAD'},body:''};
  if(/^\/(usaciv|chinaciv|worldciv|api\/maps)$/.test(url.pathname))return {statusCode:308,headers:{...headers,Location:url.pathname+'/'+url.search},body:''};
  const key=url.pathname==='/api/maps/'?'/api/maps/index.json':url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname;
  const resource=files.get(key);
  if(!resource)return {statusCode:404,headers,body:'Not found'};
  headers['Content-Type']=resource.mime;
  headers.ETag='W/"'+resource.sha256+'"';
  headers.Vary='Accept-Encoding';
  if(inputHeaders.get('if-none-match')===headers.ETag)return {statusCode:304,headers,body:''};
  const gzip=resource.gzip && (inputHeaders.get('accept-encoding')||'').split(',').some(entry=>{
    const [name,q]=entry.trim().split(';');
    return name.toLowerCase()==='gzip' && (!q || Number(q.trim().replace(/^q=/i,''))>0);
  });
  if(gzip)headers['Content-Encoding']='gzip';
  if(method==='HEAD')return {statusCode:200,headers,body:''};
  const data=await readFile(new URL(key.slice(1)+(gzip?'.gz':''),root));
  return {statusCode:200,headers,isBase64Encoded:true,body:data.toString('base64')};
}
