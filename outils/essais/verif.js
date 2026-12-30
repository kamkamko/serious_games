const f=require('fs');const src=['memoire-dessins.js','siecles-dessins.js','siecles-gaule-dessins.js','siecles-royaume-dessins.js','siecles-moyenage-dessins.js','siecles-rois-dessins.js','siecles-chapitres.js','siecles-gaule-chapitres.js','siecles-royaume-chapitres.js','siecles-moyenage-chapitres.js','siecles-rois-chapitres.js'].map(x=>f.readFileSync(x,'utf8')).join('\n');
const D=new Function(src+';return {DESSINS,CHAPITRES,SAVOIRS,EPOQUES,SCENES,TITRES}')();
const vus=new Set();
D.CHAPITRES.forEach(c=>{const ko=[];const i=x=>{if(x&&!D.DESSINS[x])ko.push(x)};i(c.image);c.savoirs.forEach(s=>{if(!D.SAVOIRS[s])ko.push('savoir '+s);if(vus.has(s))ko.push('doublon '+s);vus.add(s)});
const ns=c.etapes.map(e=>e.n);if(new Set(ns).size!=ns.length)ko.push('noms doublés');
c.etapes.forEach(e=>{if(e.t=='recit'&&!D.SCENES[e.d])ko.push(e.d);i(e.img);(e.items||[]).forEach(x=>{if(typeof x[1]=='string')i(x[1]);if(typeof x[2]=='string')i(x[2])});
if(e.t=='probleme')e.v.forEach(v=>{const r=e.r(v);console.log(c.id,e.n,r.join(' ; '),'|',e.sol(...v));if(r.some(x=>!Number.isInteger(x)||x<0))ko.push('résultat '+e.n+r)})});
if(ko.length)console.log('!!',c.id,ko)});
Object.entries(D.SAVOIRS).forEach(([k,s])=>{if(!D.DESSINS[s[3]])console.log('savoir image',k,s[3])});
console.log(Object.keys(D.DESSINS).join(' '));

const ordres=n=>n?ordres(n-1).flatMap(l=>[...Array(n)].map((_,i)=>[...l.slice(0,i),n-1,...l.slice(i)])):[[]];
D.CHAPITRES.flatMap(c=>c.etapes).filter(e=>e.t=='enigme').forEach(e=>e.v.forEach((r,k)=>{const s=ordres(4).filter(l=>{const p=[];l.forEach((q,i)=>p[q]=i);return r.every(x=>x[1](p))});console.log('enigme',e.n,k,s.length,s.map(l=>l.map(i=>e.qui[i][0]).join('-')));}));
