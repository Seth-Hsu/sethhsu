'use strict';

function start(D){
const $=id=>document.getElementById(id);
const metrics={
"agriShare":["农业、林业和渔业增加值占比","%",[2,6,12,25],"NV.AGR.TOTL.ZS"],
"industrialShare":["工业增加值占比（含建筑）","%",[15,22,30,40],"NV.IND.TOTL.ZS"],
"agriValue":["农业、林业和渔业增加值","亿美元",[5,30,150,600],"NV.AGR.TOTL.CD"],
"industrialValue":["工业增加值（含建筑）","亿美元",[50,200,1000,5000],"NV.IND.TOTL.CD"],
"serviceValue":["服务业增加值","亿美元",[50,500,3000,10000],"NV.SRV.TOTL.CD"],
"manufacturingValue":["制造业增加值（工业子项）","亿美元",[10,100,500,2000],"NV.IND.MANF.CD"],
"forest":["森林面积占陆地比重","%",[5,20,35,60],"AG.LND.FRST.ZS"],
"area":["地表面积","平方公里",[1000,50000,300000,1000000],"AG.SRF.TOTL.K2"],
"density":["每平方公里陆地人口","人",[20,60,120,300],"EN.POP.DNST"],
"older":["65 岁及以上人口占比","%",[5,9,15,21],"SP.POP.65UP.TO.ZS"],
"agriJobs":["农业就业占比（ILO 模型估计）","%",[3,10,25,45],"SL.AGR.EMPL.ZS"],
"population":["总人口", "万人", [100, 1000, 5000, 10000], "SP.POP.TOTL"],
"workingAge":["15–64 岁人口占比", "%", [53, 60, 65, 70], "SP.POP.1564.TO.ZS"],
"marketSize":["名义 GDP", "亿美元", [100, 1000, 5000, 20000], "NY.GDP.MKTP.CD"],
"unemployment":["失业率（ILO 模型估计）", "%", [3, 5, 8, 12], "SL.UEM.TOTL.ZS"],
"industryJobs":["工业就业占比（ILO 模型估计）", "%", [10, 18, 25, 32], "SL.IND.EMPL.ZS"],
"serviceJobs":["服务业就业占比（ILO 模型估计）", "%", [30, 45, 60, 75], "SL.SRV.EMPL.ZS"],
"services":["服务业增加值占 GDP 比重", "%", [35, 45, 55, 65], "NV.SRV.TOTL.ZS"],
 growth:['实际 GDP 增速','%',[-3,0,3,6],'NY.GDP.MKTP.KD.ZG'],
 imports:['货物和服务实际进口增速','%',[-10,0,5,15],'NE.IMP.GNFS.KD.ZG'],
 exports:['货物和服务实际出口增速','%',[-10,0,5,15],'NE.EXP.GNFS.KD.ZG'],
 inflation:['居民消费价格涨幅','%',[0,2,5,10],'FP.CPI.TOTL.ZG'],
 invest:['固定资本形成占 GDP 比重','%',[15,20,25,30],'NE.GDI.FTOT.ZS'],
 stock:['存货变动占 GDP 比重','%',[-2,0,1,3],'NE.GDI.STKB.CN ÷ NY.GDP.MKTP.CN × 100'],
 credit:['私人部门国内信贷占 GDP 比重','%',[20,50,80,120],'FS.AST.PRVT.GD.ZS'],
 industry:['制造业增加值占 GDP 比重','%',[8,12,18,25],'NV.IND.MANF.ZS'],
 research:['研发支出占 GDP 比重','%',[0.5,1,2,3],'GB.XPD.RSDV.GD.ZS'],
 electricity:['人均用电量','千瓦时',[500,2000,5000,9000],'EG.USE.ELEC.KH.PC'],
 urban:['城镇人口比重','%',[25,45,65,80],'SP.URB.TOTL.IN.ZS'],
 long:['长期人均实际 GDP','2011 年国际元',[2000,6000,15000,35000],'MPD 2023 · gdppc']
};
const lenses={
 '景气与贸易周期':['产出、进口与出口可以不同步。对出口企业，先看目的市场的实际进口需求，再核对品类订单。',['imports','growth','exports']],
 '基钦库存周期':['观察存货增加或去化，再核对企业订单、渠道库存和交付周期。年度存货变动是流量，短周期识别还需要月度或季度数据。',['stock','imports']],
 '朱格拉投资周期':['固定资本形成占比反映投资强度。检验设备投资与产能周期，还应对照设备订单、产能利用率与资本开支增速。',['invest','industry']],
 '金融周期':['将私人信贷与产出放在同一年观察。完整识别需要信贷增长和实际房价等联合证据，单一信贷占比只能作为线索。',['credit','growth']],
 '库兹涅茨建设周期':['观察人口向城市集中时投资强度的变化，后续用新开工、人口迁移和基础设施投入核对。',['urban','invest']],
 '康波长波':['将技术扩散与长期生产率变化作为待检验假设。比较长期人均产出、研发投入与用电量，并保留制度、人口和贸易等竞争性解释。',['long','research','electricity']]
};
const colors=['#b36549','#e1a778','#e6dfb9','#9fbfa4','#28766d'],missing='#d4dcda';
const display=new Intl.DisplayNames(['zh-CN'],{type:'region'});
const names=Object.fromEntries(Object.entries(D.places).map(([id,[name,iso]])=>[id,id==='TWN'?'中国台湾':iso&&/^[A-Z]{2}$/.test(iso)?display.of(iso):name]));
const codes=Object.keys(names).sort((a,b)=>names[a].localeCompare(names[b],'zh-CN'));
const fmt=n=>n==null?'缺数':n.toLocaleString('zh-CN',{maximumFractionDigits:2});
const opt=(v,t)=>new Option(t,v);
function get(k,c,y){const row=D.series[k][c];return row?.[1][y-row[0]]??null;}
let metric='imports',year=2009,market='USA',peer='CHN';
for(const [k,m] of Object.entries(metrics))$('metric').add(opt(k,m[0]));
for(const id of ['market','peer'])for(const c of codes)$(id).add(opt(c,names[c]+' · '+c));
for(const l of Object.keys(lenses))$('lens').add(opt(l,l));
const macroEvents=[[1820,'1820'],[1870,'1870'],[1913,'1913'],[1929,'1929'],[1974,'1974'],[1998,'1998'],[2009,'2009'],[2020,'2020']];
for(const [y,label] of macroEvents){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(y<D.counts[metric][0])metric='long';year=y;render()};$('events').append(b);}
$('scope').textContent='从 1820 年以来的长期人均产出，到现代贸易、投资与信贷；比较历史冲击对不同市场的影响。';
function mapFill(v){if(v==null)return missing;let i=0;while(i<4&&v>=metrics[metric][2][i])i++;return colors[i];}
const NS='http://www.w3.org/2000/svg';
const shapes=[];
for(const [c,d] of Object.entries(D.paths)){const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('class','country');const label=document.createElementNS(NS,'title');p.append(label);if(names[c]){
 p.setAttribute('tabindex','0');p.setAttribute('role','button');p.setAttribute('aria-label',names[c]);
 p.addEventListener('click',()=>pick(c));p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(c)}});
 }shapes.push([c,p,label]);$('map').append(p);}
const terrain=document.createElementNS(NS,'image');
 terrain.setAttribute('href','./terrain.svg');terrain.setAttribute('width','720');terrain.setAttribute('height','288');terrain.setAttribute('class','terrain-glass');terrain.setAttribute('aria-hidden','true');$('map').append(terrain);
 $('physical').onclick=()=>{const active=$('map').classList.toggle('terrain-mode');$('physical').setAttribute('aria-pressed',String(active));};
 function pick(c){if(c===peer)peer=market;market=c;render();}
function plot(){
 const svg=$('chart'),start=Math.max(D.counts[metric][0],year-(metric==='long'?202:34));
 const years=Array.from({length:year-start+1},(_,i)=>start+i),data=[market,peer].map(c=>years.map(y=>get(metric,c,y)));
 const obs=data.flat().filter(v=>v!=null);
 if(!obs.length){svg.innerHTML='<text x="12" y="65">两地在此区间均缺数。</text>';return;}
 let min=Math.min(...obs),max=Math.max(...obs);if(min===max){min-=1;max+=1;}
 const x=i=>62+i*570/Math.max(1,years.length-1),y=v=>156-(v-min)*132/(max-min);
 let marks='';
 for(let i=0;i<4;i++){const n=min+(max-min)*i/3;marks+='<path stroke="#d5ddd6" d="M60 '+y(n)+'H635"/><text x="55" text-anchor="end" y="'+(y(n)+4)+'">'+fmt(n)+'</text>';}
 for(const [j,values] of data.entries()){
   let path='',prev=false;const color=j?'#a75434':'#11615d';
   values.forEach((v,i)=>{if(v==null){prev=false;return;}path+=(prev?'L':'M')+x(i)+' '+y(v);prev=true;marks+='<circle fill="'+color+'" r="1.9" cx="'+x(i)+'" cy="'+y(v)+'"><title>'+years[i]+' · '+fmt(v)+'</title></circle>';});
   marks+='<path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="1.9"/>';
 }
 svg.innerHTML=marks+'<text x="60" y="182">'+start+'</text><text x="635" text-anchor="end" y="182">'+year+'</text>';
}
function lens(){
 const [description,keys]=lenses[$('lens').value];$('theory').textContent=description;
 $('signals').replaceChildren(...keys.map(k=>{const li=document.createElement('li');const v=get(k,market,year);li.textContent=metrics[k][0]+' · '+names[market]+' '+year+' · '+(v==null?'该年缺数':fmt(v)+' '+metrics[k][1]);return li;}));
}
function render(){
 const [lo,hi]=D.counts[metric];year=Math.max(lo,Math.min(hi,year));
 $('metric').value=metric;$('market').value=market;$('peer').value=peer;
 if($('year').dataset.key!==metric){$('year').replaceChildren();for(let a=hi;a>=lo;a--)$('year').add(opt(a,a));$('year').dataset.key=metric;}
 $('timeline').min=lo;$('timeline').max=hi;$('year').value=year;$('timeline').value=year;$('stamp').textContent=year;
 const [label,unit,limits,source]=metrics[metric],v=get(metric,market,year),b=get(metric,peer,year);
 $('unit').textContent=label+' · '+unit;$('marketTitle').textContent=names[market];$('stat').textContent=fmt(v)+(v==null?'':' '+unit);
 $('versus').textContent='对照 '+names[peer]+'　'+fmt(b)+(b==null?'':' '+unit);
 const count=codes.filter(c=>get(metric,c,year)!=null).length;
 $('coverage').textContent='该年有值 '+count+' 个经济体。灰色表示此项缺数或未匹配。';
 $('descriptor').textContent='序列 '+source+' · 可用年份 '+lo+'–'+hi+'。';
 for(const [c,p,t] of shapes){const val=get(metric,c,year);p.setAttribute('fill',mapFill(val));p.setAttribute('class','country'+(c===market?' sel':c===peer?' peer':''));t.textContent=(names[c]||c)+' · '+fmt(val)+(val==null?'':' '+unit);}
 const bounds=['< '+limits[0],...limits.slice(0,-1).map((l,i)=>l+' 至 <'+limits[i+1]),'≥ '+limits[3],'缺数'];
 $('legend').innerHTML=bounds.map((s,i)=>'<span><i style="background:'+(colors[i]||missing)+'"></i>'+s+'</span>').join('');
 $('chartTitle').textContent=label+' · 截至 '+year+' 年';$('seriesKey').innerHTML='<b class="keyA">● '+names[market]+'</b>　<b class="keyB">● '+names[peer]+'</b>　年度缺数处断线';
 const tiles=[['population','人口'],['marketSize','名义 GDP'],['unemployment','失业率']];
 $('keyfacts').replaceChildren(...tiles.map(([k,title])=>{const box=document.createElement('div'),label=document.createElement('small'),value=document.createElement('b');
 label.textContent=title+' · '+year;const n=get(k,market,year);value.textContent=n==null?'缺数':fmt(n)+' '+metrics[k][1];box.append(label,value);return box;}));
 drawSectorMix($('sector-mix'),'产业增加值占 GDP · '+year,[['农林渔业',get('agriShare',market,year),'#93bd82'],['工业（含建筑）',get('industrialShare',market,year),'#e2ac65'],['服务业',get('services',market,year),'#7dafcb']]);
 const categories={
 '人口与就业':['population','density','workingAge','older','urban','unemployment','agriJobs','industryJobs','serviceJobs'],
 '经济与产业增加值':['marketSize','growth','agriValue','industrialValue','serviceValue','manufacturingValue','agriShare','industrialShare','services','industry'],
 '贸易、投资与创新':['imports','exports','stock','invest','inflation','credit','research','electricity','long'],
 '土地与地形':['area','forest']};
 const profile=Object.entries(categories).map(([group,keys])=>[group,keys.map(k=>{const n=get(k,market,year);return [metrics[k][0],n==null?'当年未收录':fmt(n)+' '+metrics[k][1]]})]);
 const mountain=D.terrain.peaks.filter(p=>p[4]===market).sort((a,b)=>b[3]-a[3]);
 profile[3][1].push(...(mountain.length?mountain.slice(0,8).map(p=>[p[0]+' · 地形点',fmt(p[3])+' 米']):[['地形点','此比例尺下未匹配样点']]));
 const cities=D.terrain.settlements.filter(p=>p[3]===market).sort((a,b)=>a[4]-b[4]);
 profile.push(['城市网络',[['地图库收录节点',cities.length+' 个'],['首都节点',cities.filter(p=>p[5]==='Admin-0 capital').map(p=>p[0]).join('、')||'未匹配'],['代表节点',cities.slice(0,8).map(p=>p[0]).join('、')||'无']]]);
 drawRegionProfile($('world-profile'),profile);
 if((market==='CHN'||peer==='CHN')&&['imports','exports'].includes(metric)) $('descriptor').textContent+=' 中国：1983–2019 IMF IFS 不变价年值计算同比；2020–2025 OECD 年度估计。';
 plot();lens();sim();
}
$('market').onchange=e=>pick(e.target.value);
$('peer').onchange=e=>{if(e.target.value===market)market=peer;peer=e.target.value;render();};
$('metric').onchange=e=>{metric=e.target.value;render();};
$('timeline').oninput=$('year').onchange=e=>{year=Number(e.target.value);render();};
$('lens').onchange=lens;$('jump').onclick=()=>{metric=lenses[$('lens').value][1][0];render();$('atlas').scrollIntoView();};
const fields=[
 ['base','基期该市场年收入（万元）',1000,0,1e12],['margin','基期毛利率（%）',30,0,100],['fixed','年固定费用（万元）',240,0,1e12],
 ['beta','需求敏感系数（倍）',1,0,10],['spread','需求上下浮动（百分点）',5,0,100],['fx','外币兑人民币变动（%）',0,-99,1000],['cost','人民币单位变动成本涨幅（%）',0,-100,1000]
];
for(const [id,label,value,min,max] of fields){const l=document.createElement('label');l.textContent=label;const input=document.createElement('input');Object.assign(input,{type:'number',step:'any',required:true,id,value,min,max});l.append(input);$('inputs').append(l);}
function measure(v,shock){
 const volume=Math.max(0,1+shock*v.beta/100),sales=v.base*volume*(1+v.fx/100);
 const variable=v.base*(1-v.margin/100)*volume*(1+v.cost/100);
 return [sales,sales-variable-v.fixed];
}
function sim(){
 const manual=$('shockMode').value==='manual',hist=get('imports',market,year),custom=$('shock');custom.disabled=!manual;
 const shock=manual?custom.valueAsNumber:hist;
 $('basis').textContent=(manual?'自设需求情景 · '+names[market]:'历史重放 · '+names[market]+' '+year+' 年 · 实际进口增速 '+(hist==null?'缺数':fmt(hist)+'%'))+'。经营参数为演示假设，可替换为该市场业务数据。';
 const v=Object.fromEntries(fields.map(([id])=>[id,$(id).valueAsNumber]));
 if(shock==null){$('results').textContent='该市场当年缺少实际进口增速。可改选年份，或选择“自行设定市场需求冲击”。';return;}
 if(!Number.isFinite(shock)||(manual&&(custom.value===''||!custom.validity.valid))||fields.some(([id])=>!$(id).validity.valid||!Number.isFinite(v[id]))){$('results').textContent='请检查输入值和允许范围。';return;}
 const baseline=v.base*v.margin/100-v.fixed;
 let rows='<tr><th>基期业务</th><td>—</td><td>'+fmt(v.base)+'</td><td>'+fmt(baseline)+'</td><td>—</td></tr>';
 for(const [label,delta] of [['下行',-v.spread],['中心',0],['上行',v.spread]]){
    const change=Math.max(-100,shock+delta),[sales,profit]=measure(v,change);
    rows+='<tr><th>'+label+'</th><td>'+fmt(change)+'%</td><td>'+fmt(sales)+'</td><td>'+fmt(profit)+'</td><td>'+fmt(profit-baseline)+'</td></tr>';
 }
 $('results').innerHTML='<table><thead><tr><th>情景</th><th>需求冲击</th><th>收入（万元）</th><th>经营利润（万元）</th><th>较基期利润变化（万元）</th></tr></thead><tbody>'+rows+'</tbody></table>';
}
$('shockMode').onchange=sim;$('shock').oninput=sim;$('inputs').oninput=sim;
$('sources').innerHTML='<dl>'+Object.entries(metrics).map(([k,[name,unit,,code]])=>'<dt>'+name+' · '+unit+'</dt><dd>'+code+' · '+D.counts[k][0]+'–'+D.counts[k][1]+' · '+fmt(D.counts[k][2])+' 条</dd>').join('')+'</dl><p>中国实际贸易增速来源：<a href="https://fred.stlouisfed.org/data/NMRXDCCNA">IMF 进口</a>、<a href="https://fred.stlouisfed.org/data/NXRXDCCNA">IMF 出口</a>、OECD Economic Outlook <a href="https://doi.org/10.1787/ce188438-en">2023/1</a>、<a href="https://doi.org/10.1787/83363382-en">2025/1</a>、<a href="https://doi.org/10.1787/2d1956f0-en">2026/1</a>。地形点采用 Natural Earth 具名样本，海拔按原版标注。</p>';
render();

}

async function jsonAt(url){const r=await fetch(url);if(!r.ok)throw Error('HTTP '+r.status);return r.json();}
async function boot(){
 const manifest=await jsonAt('/api/maps/world.json');
 const [paths,terrain,...entries]=await Promise.all([jsonAt(manifest.geometry),jsonAt(manifest.terrain),...Object.entries(manifest.indicators).map(async ([k,m])=>[k,await jsonAt(m.url)])]);
 start({places:manifest.places,counts:manifest.coverage,series:Object.fromEntries(entries),paths,terrain});
}
boot().catch(()=>{const msg=document.getElementById('scope');msg.textContent='部分数据加载失败，请刷新页面重试。';msg.setAttribute('role','alert');});
