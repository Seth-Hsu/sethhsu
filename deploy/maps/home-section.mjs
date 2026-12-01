// Render inside the site's existing home-page React tree, before its research index.
const cards=[
 {path:'/usaciv/',name:'美国地图',text:'探索城市、产业集群与各州人口普查。',image:'/usaciv/og-image.png'},
 {path:'/chinaciv/',name:'中国地图',text:'对比各省市场与就业，测算两个候选地区。',image:'/chinaciv/cover.svg'},
 {path:'/worldciv/',name:'世界地图',text:'回看经济周期，重放贸易冲击。',image:'/worldciv/cover.svg'}
];
const css=`
.atlas-home-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:16px 0 8px}
.atlas-home-card{overflow:hidden;border-radius:12px;border:1px solid #b9c8bd;background:#fffefa;color:#213e38;text-decoration:none;display:block}
.atlas-home-card img{width:100%;height:clamp(100px,10vw,158px);object-fit:cover;display:block;background:#203a43}
.atlas-home-card div{padding:12px 15px 15px}.atlas-home-card h3{font:600 22px/1.4 Georgia,"Songti SC",serif;margin:0}
.atlas-home-card p{font-size:14px;margin:4px 0 0;color:#4a6057}.atlas-home-card:hover,.atlas-home-card:focus-visible{outline:2px solid #8d744a;outline-offset:2px}
@media(max-width:700px){.atlas-home-grid{grid-template-columns:1fr;gap:8px}.atlas-home-card{display:grid;grid-template-columns:95px 1fr;align-items:center}.atlas-home-card img{height:100%;min-height:75px}.atlas-home-card div{padding:8px 12px}}
`;
export function renderAtlasHome(h){
 return h.jsxs('section',{id:'maps',className:'section-frame','aria-labelledby':'atlas-home-title',children:[
  h.jsx('style',{children:css}),h.jsx('h2',{id:'atlas-home-title',children:'商业地图'}),
  h.jsx('div',{className:'atlas-home-grid',children:cards.map(c=>h.jsxs('a',{className:'atlas-home-card',href:c.path,children:[
   h.jsx('img',{src:c.image,alt:'',loading:'lazy'}),h.jsxs('div',{children:[h.jsx('h3',{children:c.name}),h.jsx('p',{children:c.text})]})
  ]},c.path))})
 ]});
}
