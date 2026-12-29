const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:410,height:785},hasTouch:true,isMobile:true});const p=await ctx.newPage();const E=[];p.on('pageerror',e=>E.push(e.message+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.accept());
const R=()=>p.evaluate(()=>JSON.stringify([etat.refuge.mots,etat.refuge.savoirs,+etat.refuge.reste.toFixed(2),etat.pts,etat.refuge.lieu,etat.refuge.cours,etat.refuge.dernier,Refuge.enRoute(),app.className]));
const txt=async()=>(await p.innerText('#app')).replace(/\s+/g,' ').slice(0,260);const shot=n=>p.screenshot({path:`/tmp/essai/l-${n}.png`});
const parler=async(max=12)=>{const o=[];for(let i=0;i<max;i++){const x=await p.evaluate(()=>{const a=document.querySelector('.panneau:not([hidden])');if(!a||a.querySelector('.choix-replique'))return null;const t=a.innerText.replace(/\s+/g,' ');a.querySelector('button').click();return t;});if(!x)break;o.push(x);}return o;};
await p.goto('http://localhost:8123/siecles.html');await p.waitForURL('**/index.html');
await p.click('.portes .principal');await p.click('text=Ouvrir les yeux');await p.fill('#nom','iris');await p.click('text=Entrer dans l\'histoire');await p.waitForTimeout(200);
console.log('1',await txt(),await R());
await p.evaluate(()=>{etat.chap.abri.q.debut=1;etat.finis.abri=1;delete etat.chap.abri;etat.refuge.retour='abri';sauver();accueil();});await p.waitForTimeout(300);await shot('arrivee');console.log('2',await parler(),await R());
await p.evaluate(()=>Monde.interagir({id:'perle'}));await shot('perle');console.log('3',await txt());
await p.evaluate(()=>carteVoyages());console.log('carte: 2e lieu fermé',await p.evaluate(()=>document.querySelectorAll('.lieu')[1].classList.contains('ferme')));await p.screenshot({path:'/tmp/essai/l-carte.png',fullPage:true});await p.evaluate(()=>accueil());
// Malo pour de vrai
await p.evaluate(()=>Monde.interagir({id:'malo'}));const d=await parler();await shot('malo');console.log('4',d);await p.click('text=D\'accord, j\'y vais.');await p.waitForTimeout(500);
let f=p.frames()[1];for(let k=0;k<4;k++){const q=await f.evaluate(()=>[session.questionActuelle.a,session.questionActuelle.b,!!document.getElementById('answer-input')]);if(!q[2]){console.log('autre type',k);break;}await f.fill('#answer-input',String(q[0]*q[1]));await f.click('text=Valider');await p.waitForTimeout(300);await f.waitForFunction(()=>{const i=document.getElementById('answer-input');return i&&!i.disabled&&!i.value;},null,{timeout:9000}).catch(()=>{});}
console.log('5',await R());
// rechargement au milieu d'une activité
await p.reload();await shot('reprise');console.log('6',(await txt()));await p.click('.portes .principal');await p.waitForTimeout(500);console.log('cadre',await p.evaluate(()=>Cadre.ouvert));f=p.frames()[1];await f.click('text=← Quitter');await p.waitForTimeout(400);console.log('7',await parler(),await R());
// Rosalie pour de vrai
await p.evaluate(()=>Refuge.ouvrir('rosalie','suite'));await p.waitForTimeout(500);f=p.frames()[1];
await f.evaluate(()=>{const q=partie();});await f.click('text=Je suis prête');await p.waitForTimeout(10800);
for(let k=0;k<8;k++){const r=await f.evaluate(()=>{const p=partie(),s=trouverScene(p.scene),svg=app.querySelector('.cadre > svg');if(!svg)return app.innerText.slice(0,80);const n=[0,1,2,3,4,5,6,7,8,9,10,11,12].find(i=>s.erreurs[i]&&!p.trouvees.includes(i)&&(!p.choix||1));const g=svg.getBoundingClientRect();for(let y=10;y<880;y+=20)for(let x=10;x<800;x+=20){const m=toucher(x,y);if(m!==null){svg.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:g.left+x*g.width/800,clientY:g.top+y*g.height/880}));return 'ok';}}return 'rien';}).catch(e=>e.message.slice(0,90));if(r!=='ok'){console.log(r.replace(/\n/g,' '));break;}}
console.log('8',await R());await p.evaluate(()=>history.back());await p.waitForTimeout(400);console.log('9',await parler(),await R());
// Colombe pour de vrai
await p.evaluate(()=>Refuge.ouvrir('colombe','suite'));await p.waitForTimeout(600);f=p.frames()[1];
for(let k=0;k<90;k++){const r=await f.evaluate(()=>{const v=etat.visite;const B=[...document.querySelectorAll('#app button')].filter(x=>x.offsetParent);return [v&&v.phase,v&&v.i,v&&v.file&&v.file[v.i],v&&v.note,B.map(x=>x.textContent.trim()).filter(t=>t.length>1).slice(0,8)];});if(k<14)console.log(JSON.stringify(r));
 const m=r[2],w=await f.evaluate(m=>{const x=typeof m==='object'&&m?m:null;return x?x.mot||x.m:typeof trouver==='function'?'' :'';},m);
 const go=r[4].find(t=>/^(Commencer|Je|Suite|Continuer|Suivant|C'est|À moi|Écrire|Mot|J'ai|Cacher|Ranger)/.test(t));if(!go)break;await f.click(`#app button:has-text(${JSON.stringify(go)})`).catch(()=>{});await p.waitForTimeout(60);if(k>14)break;}
await shot('colombe');
await p.evaluate(()=>{Cadre.fermer(false)});await p.waitForTimeout(300);await parler();
// lumière des mots par un message, puis départ
await p.evaluate(()=>Refuge.ouvrir('samir','suite'));await p.waitForTimeout(500);f=p.frames()[1];await f.evaluate(()=>{for(let i=0;i<5;i++)Mission.eclat(1)});await p.waitForTimeout(300);await shot('eclat');await p.evaluate(()=>Refuge.lumiere('savoirs',4,true));console.log('10',await R());
await f.evaluate(()=>Mission.sortir());await p.waitForTimeout(400);while(await p.evaluate(()=>app.className==='perles'))await p.click('.offre button');await p.waitForTimeout(100);await shot('merci');console.log('11',await parler(),await R());
await p.evaluate(()=>Monde.interagir({id:'perle'}));await parler();await shot('partir');await p.click('text=Partir');await p.waitForTimeout(300);console.log('12',await txt(),await R());
await p.reload();console.log('13',await txt());await shot('titre2');await p.click('.portes .principal');await p.waitForTimeout(200);console.log('14',(await txt()).slice(0,100));
await p.click('text=Quitter');await p.click('text=recommencer ce chapitre');console.log('15 rendu',await R());
await p.evaluate(()=>ecranTitre());await p.click('text=Pour les parents');await p.screenshot({path:'/tmp/essai/l-parents.png'});
const [dl]=await Promise.all([p.waitForEvent('download'),p.click('text=Envoyer la partie')]);await dl.saveAs('/tmp/essai/partie.txt');console.log('16',dl.suggestedFilename(),require('fs').statSync('/tmp/essai/partie.txt').size);
const c2=await b.newContext();const q=await c2.newPage();q.on('pageerror',e=>E.push('q '+e.message));await q.goto('http://localhost:8123/');await q.click('text=Pour les parents');await q.setInputFiles('input[type=file]','/tmp/essai/partie.txt');await q.waitForTimeout(500);console.log('17',(await q.innerText('#app')).replace(/\s+/g,' ').slice(0,200),await q.evaluate(()=>JSON.stringify([Object.keys(localStorage),etat.refuge.mots,etat.moi])));
await q.click('text=Pour les parents');require('fs').writeFileSync('/tmp/essai/mauvais.txt','{"parties":1,"donnees":{"x":1}}');await q.setInputFiles('input[type=file]','/tmp/essai/mauvais.txt');await q.waitForTimeout(200);console.log('18',await q.innerText('.message'));
await q.setInputFiles('input[type=file]','/tmp/essai/partie.txt');await q.waitForTimeout(500);console.log('19',await q.evaluate(()=>localStorage.getItem('parties-v1')));
console.log('erreurs',E);await b.close();})().catch(e=>{console.log(e);process.exit(1)})
