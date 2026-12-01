function drawRegionProfile(target, groups) {
 const expanded = new Set(Array.from(target.querySelectorAll('details[open]'), x => x.dataset.group));
 const first = !target.hasChildNodes();
 const fragment = document.createDocumentFragment();
 for (const [title, rows] of groups) {
   const section = document.createElement('details');
   section.dataset.group = title;
   section.open = expanded.has(title) || (first && fragment.childElementCount === 0);
   const head = document.createElement('summary');
   head.textContent = title;
   const list = document.createElement('dl');
   for (const [label, value] of rows) {
     const term = document.createElement('dt'), detail = document.createElement('dd');
     term.textContent = label; detail.textContent = value;
     list.append(term, detail);
   }
   section.append(head, list); fragment.append(section);
 }
 target.replaceChildren(fragment);
}
function drawSectorMix(target, title, parts) {
 target.replaceChildren();
 const caption=document.createElement('strong');caption.textContent=title;target.append(caption);
 const list=document.createElement('ul');list.className='sector-list';
 for(const [name,value,color] of parts){
   const row=document.createElement('li'),label=document.createElement('span'),amount=document.createElement('b'),bar=document.createElement('i');
   label.textContent=name;amount.textContent=Number.isFinite(value)?value.toFixed(1)+'%':'当年未收录';
   bar.style.setProperty('--share',Math.max(0,Math.min(100,value||0))+'%');bar.style.setProperty('--color',color);
   row.append(label,amount,bar);list.append(row);
 }
 target.append(list);
}