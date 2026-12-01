'use strict';
const $ = id => document.getElementById(id);
const names = Object.keys(REGIONS);
const options = (items, selected) => items.map(([value,label]) => '<option value="'+value+'"'+(value===selected?' selected':'')+'>'+label+'</option>').join('');
const format = (n,places=0) => n.toLocaleString('zh-CN',{maximumFractionDigits:places,minimumFractionDigits:places});
const fmt = (p,k) => format(REGIONS[p][k]/METRICS[k][2], METRICS[k][3])+' '+METRICS[k][1];
const params = new URLSearchParams(location.search);
let region = names.includes(params.get('region')) ? params.get('region') : '广东';
let metric = Object.hasOwn(METRICS,params.get('metric')) ? params.get('metric') : 'gdp';
let selectedCity = null;
const groups = {
  '经济概览':['gdp','growth'],
  '产业结构':['primary24','secondary24','tertiary24','primaryShare24','secondaryShare24','tertiaryShare24'],
  '人口与就业':['pop20','child20','adult20','senior20','elder20','share10','share20','jobs23','women23'],
  '经营主体':['legal23','sites23'],
  '市场需求':['spend','retailGrowth','spendGrowth','income','incomeGrowth'],
  '外贸':['exports','exportGrowth','imports','importGrowth','trade','tradeGrowth'],
  '物流':['parcels','parcelGrowth','rev','parcelYield']
};
const groupOf = key => Object.keys(groups).find(group => groups[group].includes(key));
const defaultPeer = region==='浙江'?'江苏':'浙江';
let peer = names.includes(params.get('peer')) && params.get('peer')!==region ? params.get('peer') : defaultPeer;
let zoom = 1, dx=0, dy=0;
let view = ['tiles','geo'].includes(params.get('view'))?params.get('view'):'land';
const colors=['#c8d9bd','#a2c4a7','#75ad94','#538c78','#327362','#1e5448'];
const coords = {新疆:[0,2],西藏:[0,4],青海:[1,3],甘肃:[2,2],宁夏:[3,2],四川:[2,4],云南:[2,6],重庆:[3,4],贵州:[3,5],陕西:[3,3],内蒙古:[4,1],山西:[4,2],河南:[4,3],湖北:[4,4],湖南:[4,5],广西:[4,6],海南:[4,7],河北:[5,2],北京:[6,1],天津:[6,2],山东:[5,3],安徽:[5,4],江西:[5,5],广东:[5,6],江苏:[6,3],上海:[7,3],浙江:[6,4],福建:[6,5],辽宁:[7,2],吉林:[7,1],黑龙江:[7,0]};
const rank = (p,k) => 1+names.filter(n=>REGIONS[n][k]>REGIONS[p][k]).length;
const fill = p => colors[5-Math.min(5,Math.floor((rank(p,metric)-1)*6/names.length))];
const ordered = () => [...names].sort((a,b)=>REGIONS[b][metric]-REGIONS[a][metric]);
function updateURL(){
  if (!/^https?:$/.test(location.protocol)) return;
  const u=new URL(location.href);
  u.searchParams.set('region',region); u.searchParams.set('metric',metric); u.searchParams.set('view',view); u.searchParams.set('peer',peer);
  history.replaceState(null,'',u);
}
function select(p,city=null){if(peer===p)peer=region;region=p;selectedCity=city;updateURL();render();}
function toXY([lon,lat]){
  return [360+((lon-108)*13.6)*zoom+dx,220-((lat-33)*17.7)*zoom+dy];
}
function mapUI(){
  let marks='',grid='';
  if(view==='land'){
    const provincePath = ([p,d]) => '<path data-p="'+p+'" tabindex="0" role="button" aria-label="'+p+' '+fmt(p,metric)+'" d="'+d+'" fill="'+fill(p)+'" stroke="'+(p===region?'#e6ae44':p===peer?'#aa6349':'#ece9ce')+'" stroke-width="'+(p===region?3:1.1)+'"><title>'+p+' · '+fmt(p,metric)+'</title></path>';
    const places = [...PROVINCE_SHAPES].sort((a,b)=>Number(a[0]===region)-Number(b[0]===region));
    marks=places.map(provincePath).join('')+'<image href="./terrain.svg" width="740" height="415" class="terrain-glass" pointer-events="none"/>';
    for(const [p,,center] of places){
      if(['香港','澳门'].includes(p))continue;
      if(['上海','天津','北京','宁夏'].includes(p)&&p!==region)continue;
      const [x,y]=center;
      marks+='<text pointer-events="none" x="'+x+'" y="'+y+'" text-anchor="middle" fill="#202b28" stroke="#f7eed7" stroke-width="2.3" paint-order="stroke" font-weight="650" font-size="11">'+p+'</text>';
    }
  }else if(view==='geo'){
    for(let lon=70;lon<=150;lon+=5){const [x]=toXY([lon,33]);grid+='<line x1="'+x+'" y1="0" x2="'+x+'" y2="415"/><text x="'+(x+3)+'" y="16">'+lon+'°E</text>';}
    for(let lat=15;lat<=55;lat+=5){const [,y]=toXY([108,lat]);grid+='<line x1="0" y1="'+y+'" x2="740" y2="'+y+'"/><text x="5" y="'+(y-3)+'">'+lat+'°N</text>';}
    const occupied=[];
    const sorted=[...POINTS].sort((a,b)=>Number(b.name===selectedCity)-Number(a.name===selectedCity)||Number(b.name===CAPITALS[region])-Number(a.name===CAPITALS[region])||(a.rank||60)-(b.rank||60));
    for(const p of sorted){
      if(!p.coord)continue;
      const [x,y]=toXY(p.coord);
      if(x<0||x>740||y<0||y>415)continue;
      const chosen=p.name===selectedCity||(!selectedCity&&p.name===CAPITALS[region]);
      const radius=chosen?8:5;
      const label=p.name.replace('（义乌）','');const width=label.length*14+9;
      const show=!occupied.some(([xx,yy,w])=>Math.abs(yy-y)<16 && x<xx+w && xx<x+width);
      if(show)occupied.push([x,y,width]);
      marks='<g class="point" role="button" tabindex="0" aria-label="'+p.name+'，'+p.province+'" data-p="'+p.province+'" data-city="'+p.name+'"><title>'+p.name+' · '+fmt(p.province,metric)+'</title><circle cx="'+x+'" cy="'+y+'" r="'+radius+'" fill="'+fill(p.province)+'" stroke="'+(chosen?'#f0a142':'#fff')+'" stroke-width="'+(chosen?4:1.4)+'"/>'+(show?'<text x="'+(x+8)+'" y="'+(y+4)+'" font-size="13" paint-order="stroke" stroke="#ecf0e6" stroke-width="3" fill="#163f35">'+label+'</text>':'')+'</g>'+marks;
    }
  }else{
    for(const p of names){const [c,r]=coords[p],x=45+c*80+(r%2)*36,y=31+r*49;
      marks+='<g class="point" role="button" tabindex="0" aria-label="'+p+'，'+fmt(p,metric)+'" data-p="'+p+'" transform="translate('+x+' '+y+')"><title>'+p+' · '+fmt(p,metric)+'</title><polygon points="-35,-15 0,-29 35,-15 35,15 0,29 -35,15" fill="'+fill(p)+'" stroke="'+(p===region?'#ca8a31':p===peer?'#9d5845':'#f4f6ec')+'" stroke-width="'+(p===region?5:p===peer?3:2)+'"/><text text-anchor="middle" y="-1" fill="'+(rank(p,metric)<=16?'#fff':'#163c32')+'" font-size="15">'+p+'</text><text class="tile-value" text-anchor="middle" y="14" fill="'+(rank(p,metric)<=16?'#fff':'#163c32')+'" font-size="11">'+format(REGIONS[p][metric]/METRICS[metric][2],Math.min(1,METRICS[metric][3]))+'</text></g>';}
  }
  $('plot').innerHTML='<svg viewBox="0 0 740 415" aria-label="'+(view==='geo'?'城市空间分布':view==='land'?'省级地形版图':'地区蜂巢图')+'"><g stroke="#bed0bc" stroke-width=".7">'+grid.replaceAll('<text ','<text stroke="none" fill="#687e6b" font-size="10" ')+'</g>'+marks+'</svg>';
  $('zoom-tools').style.display=view==='geo'?'flex':'none';
  $('legend').textContent=(view==='geo'?'城市位置 · 可拖动视图':view==='land'?'地形与省界 · 山形代表已收录地形点':'每格代表一个地区')+' · 由浅到深表示排名由低到高';
  const svg=$('plot').firstElementChild;
  svg.querySelectorAll('[data-p]').forEach(el=>{const pick=()=>{const key=el.dataset.city||el.dataset.p; const keyboard=document.activeElement===el; select(el.dataset.p,el.dataset.city||null); if(keyboard) [...$('plot').querySelectorAll('[data-p]')].find(node=>(node.dataset.city||node.dataset.p)===key)?.focus();};el.onclick=pick;el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();pick()}};});
  if(view==='geo'){
    let start;
    svg.onpointerdown=e=>{if(e.target.closest('[data-p]'))return;start=[e.clientX,e.clientY];svg.setPointerCapture(e.pointerId);};
    svg.onpointerup=e=>{if(!start)return;const scale=740/svg.getBoundingClientRect().width;dx=Math.max(-1200,Math.min(1200,dx+(e.clientX-start[0])*scale));dy=Math.max(-800,Math.min(800,dy+(e.clientY-start[1])*scale));start=null;mapUI();};
  }
}
function delta(k) {
  const [,unit,divisor,places] = METRICS[k];
  const n = (REGIONS[region][k]-REGIONS[peer][k])/divisor;
  return (n>0?'+':'')+format(n,places)+' '+(unit==='%'?'个百分点':unit);
}
function comparisonTable(keys) {
  return '<thead><tr><th>指标</th><th>'+region+'</th><th>'+peer+'</th><th>相差（前者减后者）</th></tr></thead><tbody>'+
    keys.map(k=>'<tr class="'+(k===metric?'current-row':'')+'"><th scope="row">'+METRICS[k][0]+'</th><td>'+fmt(region,k)+'</td><td>'+fmt(peer,k)+'</td><td>'+delta(k)+'</td></tr>').join('')+'</tbody>';
}
const metricYear=k=>/\d{2}$/.test(k)?2000+Number(k.slice(-2)):2025;
function render(){
  drawSectorMix($('sector-mix'),region+' · 2024 年产业占比',[['第一产业',REGIONS[region].primaryShare24,'#93bd82'],['第二产业',REGIONS[region].secondaryShare24,'#e2ac65'],['第三产业',REGIONS[region].tertiaryShare24,'#7dafcb']]);
  const sections=Object.entries(groups).map(([title,keys])=>[title,keys.map(k=>[METRICS[k][0]+' · '+metricYear(k),fmt(region,k)])]);
  const cities=PROVINCE_CITIES[region];sections.push(['城市网络',[['省会或首府',CAPITALS[region]],['地图库收录节点',cities.length+' 个'],['代表节点',cities.slice(0,8).join('、')||'无']]]);const mountains=PROVINCE_TERRAIN[region];
  sections.push(['地形样点 · Natural Earth',mountains.length?mountains.map(p=>[p.name,p.elevationM+' 米']):[['收录情况','该省当前未匹配具名高程点']]]);drawRegionProfile($('province-profile'),sections);
  const group=groupOf(metric);
  const active=groups[group];
  $('metric').innerHTML=options(active.map(k=>[k,METRICS[k][0]]),metric);
  $('region').value=region;
  $('view').value=view;
  $('peer').innerHTML=options(names.filter(p=>p!==region).map(p=>[p,p]),peer);
  for(const btn of $('lenses').children)btn.setAttribute('aria-pressed',btn.textContent===group);
  $('metric-year').textContent=metricYear(metric)+' 年';
 const ranks=ordered();
 $('distribution').innerHTML=ranks.map((p,i)=>'<i title="'+p+' · '+fmt(p,metric)+'" class="'+(p===region?'chosen':p===peer?'peer':'')+'" style="height:'+Math.round(8+(31-i)*0.72)+'px"></i>').join('');
 $('name').textContent=selectedCity||region;
  const city=POINTS.find(p=>p.name===selectedCity);
  $('selected-kind').textContent=city?'城市节点 · '+region:'省级地区档案';
  $('indicator').textContent=region+' · '+METRICS[metric][0];
  $('map-title').textContent=METRICS[metric][0]+'分布';
  $('headline').textContent=fmt(region,metric);
  $('what').textContent='31 地区排名 '+rank(region,metric)+' / 31'+(city?.revenueRank?' · 本市快递收入 '+fmtCityRevenue(city):'')+(city?.rank?' · 本市快递处理量 '+format(city.count/10000,2)+' 亿件（第 '+city.rank+' 位）':'');
  $('difference').textContent=peer+' '+fmt(peer,metric)+'，相差 '+delta(metric)+'。';
  $('facts').innerHTML=active.filter(k=>k!==metric).slice(0,3).map(k=>'<div><dt>'+METRICS[k][0]+'</dt><dd>'+fmt(region,k)+'</dd></div>').join('');
  $('pair').textContent=region+' 与 '+peer;
  $('compare-caption').textContent=group+' · '+active.length+' 项指标 · '+[...new Set(active.map(metricYear))].sort().join(' / ')+' 年';
  $('comparison').innerHTML=comparisonTable(active);
  $('other-comparison').innerHTML=comparisonTable(Object.keys(METRICS).filter(k=>!active.includes(k)));
  $('leaders').innerHTML=ordered().map(p=>'<li><button data-region="'+p+'">'+rank(p,metric)+'　'+p+' · '+fmt(p,metric)+'</button></li>').join('');
  mapUI();
}
function changeMetric(k){metric=k;updateURL();render();}
for (const [group,keys] of Object.entries(groups)){
  const button=document.createElement('button');
  button.textContent=group;
  button.onclick=()=>{if(groupOf(metric)!==group)changeMetric(keys[0]);};
  $('lenses').append(button);
}
$('region').innerHTML=options(names.map(p=>[p,p]),region);
$('metric').onchange=e=>changeMetric(e.target.value);
$('region').onchange=e=>select(e.target.value);
$('peer').onchange=e=>{peer=e.target.value;updateURL();render()};
$('view').onchange=e=>{view=e.target.value;selectedCity=null;updateURL();render()};
$('zoom-in').onclick=()=>{zoom=Math.min(5,zoom*1.4);mapUI()};
$('zoom-out').onclick=()=>{zoom=Math.max(.75,zoom/1.4);mapUI()};
$('reset').onclick=()=>{zoom=1;dx=dy=0;mapUI()};
$('leaders').onclick=e=>{const p=e.target.closest('button')?.dataset.region;if(p){select(p);$('region').focus();}};
function fmtCityRevenue(p){return format(p.revenue,1)+' 亿元（第 '+p.revenueRank+' 位）';}
function filterCities(){
  const q=$('city-search').value.trim();
  const revenue=$('city-sort').value==='revenue';
  const key=revenue?'revenueRank':'rank';
  const cities=POINTS.filter(p=>p[key]).sort((a,b)=>a[key]-b[key]);
  const matches=cities.filter(p=>(p.name+p.province).includes(q));
  $('city-list').replaceChildren();
  for(const p of matches){
    const button=document.createElement('button');
    button.textContent=p[key]+'　'+p.name+' · '+(revenue?format(p.revenue,1)+' 亿元':format(p.count/10000,2)+' 亿件');
    button.onclick=()=>{view='geo';zoom=1;dx=0;dy=0;select(p.province,p.name);$('atlas').scrollIntoView();$('region').focus({preventScroll:true});};
    $('city-list').append(button);
  }
  $('city-count').textContent=matches.length?'匹配 '+matches.length+' 城':'未找到匹配城市，可试省份简称。';
}
$('city-search').oninput=filterCities;
$('city-sort').onchange=filterCities;
$('download').onclick=()=>{
  const keys=Object.keys(METRICS);
  const rows=[['地区',...keys.map(k=>METRICS[k][0]+'（'+metricYear(k)+'年，'+METRICS[k][1]+'）')],...names.map(p=>[p,...keys.map(k=>(REGIONS[p][k]/METRICS[k][2]).toFixed(k==='gdp'||k==='parcels'?5:METRICS[k][3]))])];
  const url=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='中国商业地图-31地区-普查及年度数据.csv';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
};
filterCities();
render();
'use strict';
const modelDefs={
  warehouse:[
    ['volume','基准月订单量（单）',8000,8000,1],
    ['saving','单均配送节省（元）',5,4.7,.01],
    ['handling','单均新增操作、调拨及库存损耗（元）',1.5,1.9,.01],
    ['fixed','新增月固定成本（元）',24000,18500,.01]
  ],
  entry:[
    ['reach','预计可触达客户数（人/月）',20000,16000,1],
    ['rate','基准购买转化率（%）',3,3.5,.01,100],
    ['price','平均实收客单价（元）',240,240,.01],
    ['variable','单笔商品、履约及预计退货损失（元）',160,155,.01],
    ['marketing','月度渠道与推广支出（元）',18000,14000,.01],
    ['fixed','其他新增月固定成本（元）',20000,22000,.01]
  ]
};
const yuanToCents = n => Math.round(n*100);
function estimate(model, v, multiplier){
  const warehouse=model==='warehouse';
  const rate=Math.min(100000,yuanToCents(v.rate||0)*multiplier);
  const orders=warehouse?Math.floor(v.volume*multiplier/10):Math.floor(v.reach*rate/100000);
  const unit=warehouse?yuanToCents(v.saving)-yuanToCents(v.handling):yuanToCents(v.price)-yuanToCents(v.variable);
  const fixed=yuanToCents(v.fixed)+(warehouse?0:yuanToCents(v.marketing));
  return {orders, profit:(unit*orders-fixed)/100, threshold:fixed===0?0:unit>0?Math.ceil(fixed/unit):null};
}
const storeKey='seth-business-atlas-scenarios-v1';
let saved={};
try { const loaded=JSON.parse(localStorage.getItem(storeKey)||'{}');if(loaded&&typeof loaded==='object')saved=loaded;}catch{}
const scenarioRegions=()=>names.map(p=>[p,p]);
function showModel(){
  const kind=$('question').value;
  $('transfer').textContent='';
  $('instructions').textContent=kind==='warehouse'?'比较维持现状与两个候选仓的月度成本。输入同一业务范围的数据，下行与上行情景将基准订单量分别调至 70% 和 130%。':'比较暂缓进入与两个候选市场。输入每月能触达的客户、转化率和成本，下行与上行情景将转化率分别调至基准的 70% 和 130%，每位新客户按一单计算。';
  const root=$('scenarios');root.replaceChildren();
  for(let i=0;i<2;i++){
    const v=saved[kind]?.[i]||{};
    const p=names.includes(v.region)?v.region:(i?'浙江':'广东');
    const panel=document.createElement('article');panel.className='scenario';
    panel.innerHTML='<h3>方案 '+(i?'B':'A')+'</h3><label>候选地区<select id="m-region-'+i+'">'+options(scenarioRegions(),p)+'</select></label><p class="context" id="m-context-'+i+'"></p><div class="fields">'+modelDefs[kind].map(([k,label,a,b,step,max])=>'<label>'+label+'<input required type="number" min="0" '+(max?'max="'+max+'"':'')+' step="'+step+'" id="m-'+i+'-'+k+'"></label>').join('')+'</div>';
    root.append(panel);
    for(const [k,,a,b] of modelDefs[kind]){$('m-'+i+'-'+k).value=Number.isFinite(v[k])?v[k]:(i?b:a);}
  }
  root.oninput=calculate;root.onchange=calculate;calculate();
}
function calculate(){
  const kind=$('question').value;const vals=[];
  for(let i=0;i<2;i++){
    const p=$('m-region-'+i).value;const v={region:p};
    $('m-context-'+i).textContent='地区参照 · '+(kind==='warehouse'?'快递业务量 '+fmt(p,'parcels'):'人均消费支出 '+fmt(p,'spend'))+'。请按企业数据填写假设。';
    for(const [k] of modelDefs[kind]){
      const input=$('m-'+i+'-'+k);
      if(!input.validity.valid||!Number.isFinite(input.valueAsNumber)||input.valueAsNumber>1e12){$('out').replaceChildren();$('conclusion').textContent='请检查两套方案的输入范围和小数位数。';return;}
      v[k]=input.valueAsNumber;
    }
    vals.push(v);
  }
  saved[kind]=vals;
  try{localStorage.setItem(storeKey,JSON.stringify(saved))}catch{}
  let rows='';
  for(const [label,f] of [['下行',7],['基准',10],['上行',13]]){
    const [a,b]=vals.map(v=>estimate(kind,v,f));const best=Math.max(0,a.profit,b.profit);
    const top=[['维持现状',0],['A',a.profit],['B',b.profit]].filter(x=>x[1]===best).map(x=>x[0]).join('、');
    const money=n=>'<td class="'+(n<0?'negative':'positive')+'">'+(n>0?'+':'')+format(n,2)+'</td>';
    rows+='<tr><th>'+label+'</th><td>0</td>'+money(a.profit)+money(b.profit)+'<td>'+top+'</td></tr>';
  }
  $('out').innerHTML='<thead><tr><th>需求情景</th><th>维持现状</th><th>A · '+vals[0].region+'</th><th>B · '+vals[1].region+'</th><th>当月贡献最高</th></tr></thead><tbody>'+rows+'</tbody>';
  const explain=vals.map((v,i)=>{const r=estimate(kind,v,10);return (i?'B':'A')+' 基准 '+format(r.orders)+' 单，'+(r.threshold===null?'单笔贡献不足以覆盖投入':'盈亏平衡点 '+format(r.threshold)+' 单')});
  $('conclusion').textContent=explain.join('；')+'。'+(kind==='warehouse'?'增量贡献＝订单量 × 单均净节省 − 新增固定成本。':'增量贡献＝成交单量 ×（客单价 − 单笔变动成本）− 推广与固定投入。')+'未估算税费和资金占用。';
}
$('question').onchange=showModel;
$('clear').onclick=()=>{delete saved[$('question').value];showModel()};
showModel();

$('to-model').onclick=()=>{
  $('m-region-0').value=region;
  $('m-region-1').value=peer;
  calculate();
  $('transfer').textContent='已将 '+region+' 和 '+peer+' 分别设为方案 A、B。请按两地实际经营情况核对下方参数。';
  $('model').scrollIntoView();
  $('question').focus({preventScroll:true});
};
