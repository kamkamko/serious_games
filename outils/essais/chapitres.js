const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const E=[];let ids;
const page=async()=>{const p=await(await b.newContext({viewport:{width:410,height:785},hasTouch:true,isMobile:true})).newPage();p.on('pageerror',e=>E.push(e.message));await p.goto('http://localhost:8123/');await p.evaluate(()=>{etat.moi={nom:'Iris',peau:0,cheveux:1,coiffe:1};etat.ouvert=true;etat.finis={abri:1,chiot:1};etat.refuge.dit=['intro'];sauver();});return p;};
const P=await Promise.all([0,1,2,3].map(page));ids=await P[0].evaluate(()=>CHAPITRES.map(c=>c.id));
await Promise.all(P.map(async(p,k)=>{for(let i=k;i<ids.length;i+=4){await p.evaluate(c=>{etat.chap={};etat.chap[c]=nouveauChapitre(c);etat.chap[c].q.debut=1;etape(c);},ids[i]);await p.waitForTimeout(150);await p.screenshot({path:`/tmp/essai/t-${i}-a.png`});await p.evaluate(()=>Monde.ouvrirPlan());await p.waitForTimeout(100);await p.screenshot({path:`/tmp/essai/t-${i}-b.png`});}}));
console.log(E);await b.close();})()
