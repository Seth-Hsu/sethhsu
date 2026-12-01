const dialog=document.getElementById('market-dialog');
const trigger=document.getElementById('open-market');
const picker=document.getElementById('market-state');
const year=document.getElementById('census-year');
const panel=document.getElementById('market-body');
const hint=document.getElementById('market-status');
let dataset;
const industry={agriculture:'Agriculture',mining:'Mining',construction:'Construction',manufacturing:'Manufacturing',wholesale:'Wholesale',retail:'Retail',transportation:'Transportation',utilities:'Utilities',information:'Information',finance:'Finance',real_estate:'Real estate',professional:'Professional services',management:'Management',admin:'Administrative services',education:'Education',health:'Health care',arts:'Arts',accommodation:'Accommodation & food',other:'Other services',public_admin:'Public administration'};
const count=n=>n.toLocaleString('en-US');
function display(){
 const state=dataset.states[picker.value],i=dataset.years.indexOf(Number(year.value)),pop=state.population[i],prior=state.population[i-1];
 const change=prior==null?'First available census':((pop/prior-1)*100).toFixed(1)+'% since '+dataset.years[i-1];
 document.getElementById('market-number').textContent=count(pop);
 document.getElementById('market-change').textContent=change;
 const usd = n => '$' + (n / 1e9).toLocaleString('en-US',{maximumFractionDigits:3}) + ' bn';
 const sorted = obj => Object.entries(obj || {}).filter(([,n]) => n != null).sort((a,b) => b[1]-a[1]);
 const sectorRows = sorted(state.gdp_by_industry).map(([k,n]) => [industry[k] || k.replaceAll('_',' '),usd(n)]);
 const terrainRows = sorted(state.land).map(([k,n]) => [k,(100*n).toFixed(1)+'%']);
 const e = state.tileElevation;
 if(e) terrainRows.unshift(['Mapped hex elevation · mean',count(e.mean)+' m'],['Range of hex means',count(e.min)+' to '+count(e.max)+' m'],['Mapped cells',count(e.cells)]);
 const profile = [['GDP by industry · '+(state.gdp_year||'year unavailable'),[
   ...(state.gdp!=null?[['Total nominal GDP',usd(state.gdp)]]:[]),...sectorRows,['Source',state.sourceNote || 'BEA / USACiv · current USD']]],
 ['People & households · ACS 2025',[['Population',state.population2025],['Median household income ($)',state.median_income],['Median monthly rent ($)',state.median_rent],['Median home value ($)',state.home_value]].filter(([,v])=>v!=null).map(([l,v])=>[l,count(v)])],
 ['Employment by industry · ACS 2025',sorted(state.jobs).map(([k,n])=>[industry[k]||k,count(n)])],
 ['Terrain & land cover · ETOPO1 / NLCD 2021',terrainRows]];
 drawRegionProfile(document.getElementById('us-profile'),profile.map(([title,rows])=>[title,rows.length?rows:[['Coverage','No regional observation in this source']]]));
 const chart=document.getElementById('census-bars');chart.replaceChildren();
 const max=Math.max(...state.population);
 dataset.years.forEach((y,index)=>{const button=document.createElement('button');button.type='button';button.style.setProperty('--height',(12+60*state.population[index]/max)+'px');button.setAttribute('aria-pressed',index===i);button.title=y+' · '+count(state.population[index]);button.setAttribute('aria-label',button.title);button.textContent=String(y).slice(2);button.onclick=()=>{year.value=y;display();chart.children[index].focus()};chart.append(button);});
 const jobs=document.getElementById('market-industry');jobs.replaceChildren();
 if(state.jobs){const list=Object.entries(state.jobs).sort((a,b)=>b[1]-a[1]);for(const [k,n] of list.slice(0,5)){const row=document.createElement('div'),label=document.createElement('span'),bar=document.createElement('i'),v=document.createElement('b');label.textContent=industry[k]||k;bar.style.width=(100*n/list[0][1])+'%';v.textContent=count(n);row.append(label,v,bar);jobs.append(row);}}
 else jobs.textContent='The original ACS map has no industry profile for this area.';
}
trigger.onclick=async()=>{
 dialog.showModal();
 try{
 if(!dataset){const res=await fetch('/api/maps/us.json');if(!res.ok)throw Error();dataset=await res.json();for(const p of Object.keys(dataset.states))picker.add(new Option(p,p));for(const y of dataset.years)year.add(new Option(y,y));year.value=2020;picker.value='Missouri';}
 const ref=new URLSearchParams(location.hash.slice(1)).get('state');const match=Object.entries(dataset.states).find(([name,r])=>ref&&(r.fips===ref||name.toLowerCase()===ref.toLowerCase()));if(match)picker.value=match[0];
 hint.hidden=true;panel.hidden=false;display();
 }catch{hint.hidden=false;hint.textContent='Census data could not load. Close and reopen to retry.';}
};
picker.onchange=year.onchange=display;
document.getElementById('market-close').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>trigger.focus());
dialog.addEventListener('keydown',e=>e.stopPropagation());
