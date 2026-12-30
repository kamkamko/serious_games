const {chromium}=require('playwright');const path='http://localhost:8123/index.html';
const MODE=process.argv[2]||'juste';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:410,height:785},hasTouch:true,isMobile:true});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>m.type()==='error'&&errs.push('console '+m.text()));
await p.addInitScript(()=>{
 window.$=s=>[...document.querySelectorAll(s)];
 window.bt=t=>$('#app button').find(b=>!b.hidden&&b.textContent.replace(/\u00a0/g,' ').trim()===t);
 window.clic=t=>{const x=bt(t);if(!x)throw Error('bouton absent: '+t+' | '+app.innerText.slice(0,200));x.click();};
 window.taperTxt=t=>{for(const c of t){const l=c.toLowerCase();if(c!==l)clic('Maj');if(c===' ')clic('espace');else{const k=$('.lettres button').find(x=>x.textContent===c||x.textContent===l);if(!k)throw Error('touche '+c);k.click();}}};
 window.vider=()=>{for(let i=0;i<115;i++)$('[aria-label=Effacer]')[0].click();};
 window.nb=n=>{for(const c of String(n))$('.clavier button').find(x=>x.textContent===c).click();};
 window.cur=()=>window.ENC;
 // pose : remplit la feuille par la définition attendue
 window.poserOp=(a,op,b,faux)=>{const o=$('.poser-op')[0];if(o)o.click();nb(a);$('.signes button').find(x=>x.textContent===op).click();nb(b);clic('Poser');
  if(!$('.feuille').length)throw Error('pas de feuille '+a+op+b+' '+app.innerText);
  const set=(r,c,d)=>{$(`[data-case="${r},${c}"]`)[0].click();nb(d);};
  if(op==='×'&&b>a)[a,b]=[b,a];
  const f=op==='×'?Calculs.feuilleMultiplication(a,b):op==='÷'?Calculs.feuilleDivision(a,b):feuilleSimple(a,b,op);
  const mettre=(z,n)=>{const s=String(n);[...s].forEach((d,i)=>set(z.r,z.sens<0?z.c1-(s.length-1-i):z.c0+i,d));};
  const Z=n=>f.zones.filter(z=>z.nom===n);
  if(op==='×'){const res=Z('resultat')[0],l=f.zones.filter(z=>z!==res);const ds=[...String(b)].reverse();l.forEach((z,i)=>mettre(z,a*ds[i]*10**i));mettre(res,a*b);}
  else if(op==='÷'){mettre(Z('quotient')[0],Math.floor(a/b));mettre(Z('reste')[0],a%b);}
  else mettre(Z('resultat')[0],op==='+'?a+b:a-b);
  for(let g=0;g<8&&$('.feuille').length;g++){const x=$('.clavier .ok')[0];x.click();if($('.feuille').length&&x.textContent==='Valider'&&$('.message').some(m=>/erreur|Écris/.test(m.textContent)))throw Error('feuille refusée '+a+op+b+' '+$('.message').map(m=>m.textContent));}
  if($('.feuille').length)throw Error('feuille bloquée '+a+op+b);
 };
});
await p.goto(path);
const crochet=()=>p.evaluate(()=>{const o=window.epreuve;window.epreuve=a=>{window.ENC={q:a.x.s?{t:'savoir',id:a.x.s}:etapeDe(a.c,a.x.n),memo:a.memo,v:a.x.v||0,r:!!a.x.r,nom:a.x.n||a.x.s,i:0,n:0};o(a);};Monde.vite=40;});
await crochet();
const jouerEtape=async(id,faux)=>{
 const c=await p.evaluate(id=>{const c=cur(id);return {t:c.q.t,i:c.i,n:c.n,r:c.r,v:c.v}},id);
 if(c.t==='lampe'){const pts=await p.evaluate(id=>cur(id).q.items.map(x=>[x[1],x[2]]),id);const r=await p.locator('.scene svg').boundingBox();const P=([x,y])=>[r.x+x/400*r.width,r.y+y/280*r.height];await p.mouse.move(...P(pts[0]));await p.mouse.down();for(const q of pts)await p.mouse.move(...P(q),{steps:4});await p.mouse.up();await p.evaluate(()=>clic('Je les ai bien en tête'));return c;}
 if(c.t==='peindre'){const r=await p.locator('.scene').boundingBox();await p.mouse.move(r.x+80,r.y+80);await p.mouse.down();await p.mouse.move(r.x+250,r.y+150,{steps:12});await p.mouse.up();await p.evaluate(()=>clic('Ma peinture est finie'));return c;}
 if(c.t==='carte'){const [L,CL,CH]=await p.evaluate(id=>{const q=cur(id).q,C=CARTES[q.carte||'prehistoire'];return [q.lieux.map(l=>{const z=(C.lieux||LIEUX)[l[0]];return Array.isArray(z[0])?z[0]:z}),C.l||318,C.h||268]},id);for(const [x,y] of L){const r=await p.locator('.scene svg').boundingBox();if(faux){for(let k=0;k<2;k++)await p.mouse.click(r.x+(x>CL/2?6:CL-8)/CL*r.width,r.y+(y>CH/2?6:CH-6)/CH*r.height);}await p.mouse.click(r.x+x/CL*r.width,r.y+y/CH*r.height);}return c;}
 await p.evaluate(async([id,faux])=>{
  const {q,v}=cur(id),t=q.t;const tours=faux?3:1;const val=()=>clic('Valider');
  if(t==='recit'){clic('Continuer');return;}
  if(t==='chien'){clic('C\'est son nom');return;}
  if(t==='explorer'){$('.point').forEach(x=>x.click());clic('J\'ai tout regardé');return;}
  if(t==='probleme'){const a=q.v[v%q.v.length],r=q.r(a);if(r.some(x=>!Number.isInteger(x)||x<0))throw Error('résultat '+r);
   if(faux){for(let k=0;k<3;k++){$('.champ .case').forEach((c,i)=>{c.click();for(let z=0;z<7;z++)$('[aria-label=Effacer]')[0].click();nb(r[i]+7+k);});val();if($('.verdict').length)break;}return;}
   // toutes les opérations énoncées dans la solution
   const sol=q.sol(...a).replace(/[\u202f\u00a0]/g,' ').replace(/(\d) (?=\d{3})/g,'$1');
   const ops=[...sol.matchAll(/(?<![×÷+−] |\d)(\d+) ([+−×÷]) (\d+)(?= ?=| :)/g)].map(m=>[+m[1],m[2],+m[3]]);
   for(const [x,o,y] of ops){if(o==='÷'&&(y<2||y>99))continue;poserOp(x,o,y);}
   window.nops=(window.nops||0)+ops.length;
   $('.champ .case').forEach((k,i)=>{k.click();while(k.textContent.trim())$('[aria-label=Effacer]')[0].click();nb(r[i]);});val();return;}
  if(t==='mot'){for(let k=0;k<tours;k++){if(faux){vider();taperTxt('xyz');}else taperTxt(q.mot);val();}return;}
  if(t==='copie'){clic('Je la sais : cacher la phrase');for(let k=0;k<tours;k++){vider();taperTxt(faux?'le chat dort.':q.p);val();}return;}
  if(t==='trous'){const J=[...q.texte.matchAll(/\[([^\]]+):([^\]:]+)\]/g)].map(m=>m[2].split('|')[0]);if(J.length!==$('.trou').length)throw Error('trous');
   for(let k=0;k<tours;k++){$('.trou').forEach((b,i)=>{b.click();for(let z=0;z<21;z++)$('[aria-label=Effacer]')[0].click();taperTxt(faux&&i<2?'zz':J[i].toLowerCase());});val();}return;}
  if(t==='trier'){for(let k=0;k<tours;k++){$('.tri').forEach(l=>{const tx=l.querySelector('.tri-texte').textContent;const it=q.items.find(x=>insecables(noms(x[0]))===tx);if(!it)throw Error('tri '+tx);l.querySelectorAll('.tri-bacs button')[faux?(it[1]+1)%q.bacs.length:it[1]].click();});val();}return;}
  if(t==='toucher'){for(let k=0;k<tours;k++){$('.reponse').forEach(l=>{const it=q.items.find(x=>insecables(noms(x[0]))===l.textContent);const veut=faux?!it[1]:!!it[1];if(l.classList.contains('pris')!==veut)l.click();});val();}return;}
  if(t==='relier'){for(let k=0;k<tours;k++){const m=ENC.memo,n=q.paires.length,G=$('.paires>div:first-child .lien'),D=$('.paires>div:last-child .lien');if(k===0||!faux)m.g.forEach((i,ri)=>{G[ri].click();D[m.o.indexOf(faux?(i+1)%n:i)].click();});val();}return;}
  if(t==='ordre'){const m=ENC.memo,L=$('.suite .lien'),ord=q.items.map((_,i)=>i);if(faux)ord.reverse();ord.forEach(i=>L[m.o.indexOf(i)].click());for(let k=0;k<tours;k++)val();return;}
  if(t==='symetrie'){const Lg=q.moitie[0].length;q.moitie.forEach((l,y)=>[...l].forEach((c,x)=>{if(c==='1'){$('button.carreau')[y*Lg+(Lg-1-x)].click();}}));if(faux)$('button.carreau')[2].click();for(let k=0;k<tours;k++)val();return;}
  if(t==='savoir'){for(let k=0;k<tours;k++){vider();taperTxt(faux?'zut':SAVOIRS[q.id][1][0]);val();}return;}
  if(t==='melodie'){const m=ENC.memo;if(faux){for(let k=0;k<6;k++)$('.trou-flute')[(m.air[0]+1)%5].click();clic('Continuer l\'aventure');return;}[3,4,5].forEach(n=>m.air.slice(0,n).forEach(x=>$('.trou-flute')[x].click()));return;}
  if(t==='parcours'){const g=q.grilles[v%q.grilles.length],eau=(x,y)=>g.eau.some(e=>e[0]===x&&e[1]===y),D=[[0,-1],[1,0],[0,1],[-1,0]];const vus=new Set([g.dep.join()]),f=[[g.dep,'']];let s='';while(f.length){const [p,c]=f.shift();if(p[0]===g.but[0]&&p[1]===g.but[1]){s=c;break;}for(const o of 'agd'){const n=o==='a'?[p[0]+D[p[2]][0],p[1]+D[p[2]][1],p[2]]:[p[0],p[1],(p[2]+(o==='d'?1:3))%4];if(n[0]<0||n[1]<0||n[0]>=g.l||n[1]>=g.l||eau(n[0],n[1])||vus.has(n.join()))continue;vus.add(n.join());f.push([n,c+o]);}}if(!s)throw Error('pas de chemin');window.lg=s;
   const B=$('.commandes button');[...(faux?'a':s)].forEach(o=>B['agd'.indexOf(o)].click());
   for(let k=0;k<(faux?5:1);k++){clic('Lancer le programme');while(!$('.verdict').length){await new Promise(r=>setTimeout(r,200));if(faux&&k<4&&/Corrige|manque/.test(app.innerText)){await new Promise(r=>setTimeout(r,1500));break;}}}return;}
  if(t==='pister'){for(let g=0;g<30&&!$('.verdict').length;g++){const m=ENC.memo,b=PISTES[m.i].bonne;$('.pistes button')[faux&&g%2===0?(b+1)%3:b].click();}return;}
  if(t==='coudre'){const k=q.v[v%q.v.length];for(let i=1;i<=PATRONS[q.patron].pts.length;i++){if(faux)$('.oeillet').find(x=>!x.classList.contains('passe')&&x.textContent!==String(k*i)).click();$('.oeillet').find(x=>x.textContent===String(k*i)).click();}return;}
  if(t==='patient'){const P=PATIENTS[q.p],m=ENC.memo,pt=(x,y)=>{const s=$('.patient')[0],r=s.getBoundingClientRect(),c=P.cadre,e=Math.min(r.width/c[2],r.height/c[3]);const X=r.left+(r.width-c[2]*e)/2+(x-c[0])*e,Y=r.top+(r.height-c[3]*e)/2+(y-c[1])*e;(document.elementFromPoint(X,Y)||s).closest('.table-soin')?s.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:X,clientY:Y})):(()=>{throw Error('signe caché '+x+','+y)})();};
   if(m.temps===0){if(faux)for(let k=0;k<6;k++)pt(P.cadre[0]+3,P.cadre[1]+3);P.signes.forEach((s,i)=>{if(m.vus.includes(i))return;$('.outils button')[Object.keys(OUTILS).indexOf(s[0])].click();pt(s[1],s[2]);if(!m.vus.includes(i))throw Error('signe introuvable '+q.p+' '+i+' '+$('.decouverte')[0].innerText);});$('.bas .principal')[0].click();}
   if(m.temps===1){const B=P.coeur.bpm;if(!m.calcul){if(!m.compte){clic('Retourner le sablier');for(let z=0;z<80&&!$('.clavier').length;z++)await new Promise(r=>setTimeout(r,250));if(faux){for(let k=0;k<3;k++){for(let z=0;z<4;z++)$('[aria-label=Effacer]')[0].click();nb(k+1);clic('Valider');}}else{nb(B/4);clic('Valider');}}if(faux){nb(7);clic('Valider');nb(7);clic('Valider');}for(let z=0;z<4;z++)$('[aria-label=Effacer]')[0].click();nb(B);clic('Valider');}
     const rr=$('.reponse');if(faux)rr[(P.coeur.juste+1)%3].click();rr[P.coeur.juste].click();}
   if(m.temps===2){const rr=$('.cause');if(faux)rr[m.c.indexOf(1)].click();rr[m.c.indexOf(0)].click();}
   if(m.temps===3){const rr=$('.t-patient .reponse');m.g.forEach((i,k)=>{const v=faux?!P.gestes[i][1]:!!P.gestes[i][1];if(m.pris.includes(i)!==v)rr[k].click();});for(let k=0;k<(faux?3:1);k++)clic('Soigner');}
   return;}
  if(t==='romain'){const l=q.v[v%q.v.length];l.forEach((n,i)=>{for(let k=0;k<tours;k++){const r=i%2?enRomain(n):String(n);const s=faux?(i%2?'IIIII'.slice(k):String(3+k)):r;for(let z=0;z<9;z++)$('[aria-label=Effacer]')[0].click();for(const c of s)$('.clavier button').find(x=>x.textContent===c).click();clic('Valider');}});return;}
  if(t==='canal'){const [d,pas]=q.v[v%q.v.length];const C=$('.hauteurs button');C.forEach((b,i)=>{b.click();nb(d-pas*(i+1)+(faux&&i===3?2:0));});for(let k=0;k<(faux?5:1)&&!$('.verdict').length;k++){$('.clavier .ok')[0].click();await new Promise(r=>setTimeout(r,3000));}return;}
  if(t==='balance'){const l=q.v[v%q.v.length],P=q.poids||[1,3,9,27],m=ENC.memo;let g=0;while(!$('.verdict').length&&g++<40){const n=l[m.i];let r=null;for(let k=0;k<81;k++){let s=0,x=k;const u=P.map(p=>{const z=x%3-1;x=Math.floor(x/3);s+=z*p;return z;});if(s===(faux?n+1:n)||(faux&&n===40&&s===39)){r=u;break;}}const B=$('.les-poids button');r.forEach((z,i)=>{for(let k=0;k<3&&m.pos[i]!==z;k++)B[i].click();});clic('Peser');}return;}
  if(t==='vitrail'){const parts=q.v[v%q.v.length],nb=[0,0,0,0];parts.forEach(([c,a,b])=>nb[c]=24*a/b);nb[3]=24-nb[0]-nb[1]-nb[2];if(nb.some(x=>!Number.isInteger(x)||x<1))throw Error('fractions '+nb);const C=$('.couleurs button');let i=0;(faux?[24,0,0,0]:nb).forEach((n,c)=>{C[c].click();for(let k=0;k<n;k++)$(`[data-i="${i++}"]`)[0].dispatchEvent(new MouseEvent('click',{bubbles:true}));});for(let k=0;k<(faux?4:1)&&!$('.verdict').length;k++)clic('Poser le vitrail');return;}
  if(t==='chemin'){const cp=q.v[v%q.v.length],R=q.routes.filter((_,i)=>!cp.includes(i));const tous=[];const va=(p,d)=>{const u=p[p.length-1];if(u===q.but){tous.push([d,p]);return;}R.forEach(([a,b,k])=>{const w=a===u?b:b===u?a:null;if(w&&!p.includes(w))va([...p,w],d+k);});};va([q.dep],0);tous.sort((a,b)=>a[0]-b[0]);if(tous[1]&&tous[0][0]===tous[1][0])throw Error('deux chemins égaux');window.chem=(window.chem||[]).concat([tous.slice(0,3).map(x=>x[1].join('-')+' '+x[0])]);const [d,ch]=tous[faux?1:0];ch.slice(1).forEach(x=>$(`[data-v="${x}"]`)[0].dispatchEvent(new MouseEvent('click',{bubbles:true})));nb(d);for(let k=0;k<(faux?4:1)&&!$('.verdict').length;k++)clic('Valider');return;}
  const dodo=ms=>new Promise(r=>setTimeout(r,ms));
  if(t==='enigme'){const regles=q.v[v%q.v.length],s=solutionsEnigme(q.qui.length,regles)[0];const o=faux?[...s].reverse():s;o.forEach((x,k)=>{$('.enigme-table button').find(b=>b.querySelector('b').textContent===q.qui[x][0]).click();$('.enigme-places button')[k].click();});for(let k=0;k<(faux?4:1)&&!$('.verdict').length;k++)clic('Valider');return;}
  if(t==='jardin'){const l=q.v[v%q.v.length],touche=(x,y)=>{const s=$('.scene.jardin svg')[0],b=s.getBoundingClientRect(),e=b.width/372;s.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:b.left+(x*30+21)*e,clientY:b.top+(y*30+21)*e}));};
   for(const [a,b] of l){for(let k=0;k<(faux?4:1);k++){touche(1,0);touche(faux?1:a>11?0:a,b-1);clic('Planter');}await dodo(1250);}return;}
  if(t==='abaque'){const l=q.v[v%q.v.length],m=ENC.memo;for(let i=0;i<l.length;i++){const [a,s,b]=l[i],B=(c,txt)=>[...$('.abaque-touches>div')[c].querySelectorAll('button')].find(x=>x.textContent===txt);
    if(faux){for(let k=0;k<4;k++){B(3,m.t[3]>0?'−':'+').click();clic('Valider');}}
    else{const d=[1000,100,10,1].map(x=>Math.floor(b/x)%10);for(let c=3;c>=0;c--){if(s==='−'){if(m.t[c]<d[c]){let g=c-1;while(!m.t[g])g--;for(;g<c;g++)B(g,'1 en 10 →').click();}for(let k=0;k<d[c];k++)B(c,'−').click();}else{for(let k=0;k<d[c];k++)B(c,'+').click();if(m.t[c]>9)B(c,'← 10 en 1').click();}}clic('Valider');}
    await dodo(1450);}return;}
  if(t==='coquilles'){const l=q.v[v%q.v.length],M=motsImprimes(l);if(!M.filter(x=>x.juste).length)throw Error('sans coquille');if(faux){const i=M.findIndex(x=>!x.juste);for(let k=0;k<4;k++)$(`[data-m="${i}"]`)[0].click();}
   for(let i=0;i<M.length;i++){if(!M[i].juste)continue;for(let k=0;k<tours;k++){$(`[data-m="${i}"]`)[0].click();vider();taperTxt(faux?'zz':M[i].juste);val();}}return;}
  if(t==='ecluse'){const B=n=>$('.ecluse-touches button').find(b=>b.textContent.startsWith(n)),va=async n=>{B(n).click();await dodo(1450);},P=['Porte du bas','Vanne du bas','Porte du haut','Vanne du haut'];if(faux){B('Porte du bas').click();B('Avancer').click();B('Avancer').click();B('Porte du bas').click();B('Avancer').click();if(!/Essaie ceci.: ouvre la vanne du bas/.test($('.message')[0].textContent))throw Error('aide écluse '+$('.message')[0].textContent);}
   const suite=[P[1],P[0],'Avancer',P[0],P[1],P[3],P[2],'Avancer','Avancer',P[2],P[3],P[1],P[0],'Avancer'];for(const n of suite)await va(n);return;}
  throw Error('type '+t);
 },[id,faux]);
 return c;};

const perles=()=>p.evaluate(()=>{while($('.offre button').length)$('.offre button')[0].click();});
const suite=async()=>{const v=await p.evaluate(()=>{const x=$('.verdict')[0];const r=x?x.className+' | '+x.innerText.replace(/\n/g,' ').slice(0,80):'';if(x)clic('Continuer');return r;});await perles();return v;};
const panneau=()=>p.evaluate(async()=>{for(let g=0;g<40;g++){const x=$('.panneau:not([hidden]) button');if(!x.length)return;x[g%x.length].click();await new Promise(r=>setTimeout(r,0));}throw Error('dialogue sans fin');});
await p.evaluate(()=>{$('.portes .principal')[0].click();clic('Ouvrir les yeux');document.getElementById('nom').value='iris';clic('Entrer dans l\'histoire');});
let ids=(await p.evaluate(()=>CHAPITRES.map(c=>c.id)));if(process.argv[4]){ids=ids.slice(+process.argv[4],+process.argv[5]||99);await p.evaluate(()=>{etat.ouvert=true;delete etat.chap.abri;etat.refuge.dit=['intro'];sauver();accueil();});}let caches=new Set();
for(const id of ids){
 await p.evaluate(id=>{if(!etat.chap[id]){epoqueVue=epoqueDe(chapitre(id));carteVoyages();const x=$('.lieu')[rangDe(chapitre(id))];if(x.classList.contains('ferme'))throw Error('fermé '+id);x.click();}},id);
 let g=0,ep=0,sol=0;const ordre=[];
 while(await p.evaluate(id=>!!etat.chap[id],id)){
  if(++g>150){console.log('BOUCLE',id,ordre.join(' '),await p.evaluate(()=>app.innerText.slice(0,300)));await p.screenshot({path:'/tmp/essai/echec.png'});process.exit(1);}
  if(g%17===0){await p.reload();await crochet();await p.evaluate(()=>{const b=$('.portes .principal')[0];if(b)b.click();});}
  await perles();
  const cl=await p.evaluate(()=>app.className);
  if(/etape/.test(cl)){const nom=await p.evaluate(()=>ENC.nom);const faux=MODE==='faux'&&!(await p.evaluate(()=>ENC.r));let c;
    try{c=await jouerEtape(id,faux);const v=await suite();ordre.push(nom+(v.match(/n\d/)||[''])[0]);if(!faux&&/ n1/.test(v))sol++;ep++;}catch(e){console.log('ÉCHEC',id,nom,e.message.slice(0,500));await p.screenshot({path:'/tmp/essai/echec.png'});await b.close();process.exit(1);}
    continue;}
  if(cl!=='monde'){console.log('écran inattendu',cl,await p.evaluate(()=>app.innerText.slice(0,200)));process.exit(1);}
  await panneau();
  if(await p.evaluate(()=>app.className!=='monde'))continue;
  const r=await p.evaluate(async id=>{const attendre=async()=>{for(let k=0;k<200;k++){await new Promise(r=>requestAnimationFrame(r));if(app.className!=='monde'||!$('.panneau')[0].hidden||!Monde.m.anime)return;}throw Error('marche sans fin');};
    const qs=Monde.quetes();let a=Monde.piste();if(!a)throw Error('aucune piste');
    if(!a.el){Monde.marcher(a.x,500);await attendre();return 'auto';}
    Monde.marcher(a.x-90,520);await attendre();if(app.className!=='monde'||!$('.panneau')[0].hidden)return 'zone';
    a=Monde.piste();if(!a.el)return 'zone';const R=a.el.getBoundingClientRect();const cx=R.x+R.width/2,cy=R.y+R.height/2,e=document.elementFromPoint(cx,cy);const cache=!e||!a.el.contains(e)?a.id+' caché par '+(e?e.className.baseVal||e.className:'hors écran')+' '+Math.round(cx)+','+Math.round(cy):'';
    const s=etat.chap[id],av=JSON.stringify([s.q,s.sac,s.vus,s.pos]);a.el.click();await attendre();return cache;},id).catch(e=>'ERR '+e.message);
  if(/^ERR/.test(r)){console.log(r,id,ordre.join(' '));process.exit(1);}
  if(/caché/.test(r))caches.add(id+':'+r);
 }
 console.log(id,'actions',g,'épreuves',ep,'solutions montrées',sol,'pts',await p.evaluate(()=>etat.pts+' niv '+niveau()));if(process.argv[3])console.log(ordre.join(' '));
 await p.evaluate(()=>{while($('.offre button').length)$('.offre button')[0].click();const x=bt('Rentrer au refuge');if(x)x.click();});await perles();const cl2=await p.evaluate(()=>app.className+' '+document.querySelector('.panneau')?.innerText.slice(0,90));console.log('après:',cl2.replace(/\n/g,' '));if(!/^monde/.test(cl2))throw Error('pas au refuge');
}
console.log('cachés',[...caches]);console.log('erreurs',[...new Set(errs)]);
require('fs').writeFileSync('/tmp/essai/partie-'+MODE+'2.json',await p.evaluate(()=>localStorage.getItem('soigneuse-siecles-v1')));
await b.close();})().catch(e=>{console.log(e);process.exit(1)});
