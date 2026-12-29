const {chromium}=require('playwright');const [w,hh]=[+process.argv[2]||410,+process.argv[3]||785];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:w,height:hh},hasTouch:true,isMobile:true});const p=await ctx.newPage();const E=[];p.on('pageerror',e=>E.push(e.message+(e.stack||'').split('\n')[1]));p.on('console',m=>m.type()==='error'&&E.push('C '+m.text()));
await p.goto('http://localhost:8123/index.html');
await p.evaluate(()=>{etat.moi={nom:'Iris',peau:0,cheveux:1,coiffe:1};etat.finis={abri:1,chiot:1};etat.pts=34;etat.perles=['dent','os'];etat.refuge.dit=['intro'];sauver();accueil();});
const M=(process.argv[4]||'suite,choix,parents').split(',');p.on('dialog',d=>d.accept());for(const mode of M)for(const id of ['colombe','zelie','samir','nour','malo','rosalie','ines','pyramide']){
 if(mode==='choix'&&/ines|pyramide/.test(id)||mode==='parents'&&id==='pyramide')continue;
 const n0=E.length,url0=await p.evaluate(()=>history.length);
 await p.evaluate(([id,mode])=>mode==='parents'?Cadre.ouvrir(`${HABITANTS[id].page}.html?mission=parents`,'x'):Refuge.ouvrir(id,mode),[id,mode]);await p.waitForTimeout(700);
 await p.screenshot({path:`/tmp/essai/a-${mode}-${id}.png`});
 const f=p.frames().find(f=>f!==p.mainFrame());const t=(await f.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,110);
 const btn=await f.evaluate(()=>[...document.querySelectorAll('a,button')].filter(x=>x.offsetParent).map(x=>x.textContent.trim()).filter(x=>/←|efuge|uitter|Retour|Pause|Menu/.test(x)));
 let how='bouton';
 for(let k=0;k<3&&await p.evaluate(()=>Cadre.ouvert);k++){const fr=p.frames().find(f=>f!==p.mainFrame());await fr.evaluate(()=>{const l=[...document.querySelectorAll('a,button')].filter(x=>x.offsetParent&&/efuge|uitter|Retour|←|Pause/.test(x.textContent));const h=l[0]||[...document.querySelectorAll("button")].find(x=>x.textContent==="🏠"&&x.offsetParent);if(h)h.click();}).catch(()=>{});await p.waitForTimeout(250);how='bouton'+(k+1);}
 if(await p.evaluate(()=>Cadre.ouvert)){how='NON FERMÉ';await p.evaluate(()=>Cadre.fermer(false));}
 await p.waitForTimeout(150);
 // deuxième fois : bouton retour du téléphone
 await p.evaluate(([id,mode])=>mode==='parents'?Cadre.ouvrir(`${HABITANTS[id].page}.html?mission=parents`,'x'):Refuge.ouvrir(id,mode),[id,mode]);await p.waitForTimeout(400);
 let r=0;while(r<4&&await p.evaluate(()=>Cadre.ouvert)){await p.goBack().catch(()=>{});await p.waitForTimeout(150);r++;}
 console.log(mode,id,'|',t,'|',btn.join(' ; '),'|',how,'| retours',r,p.url().slice(21),await p.evaluate(()=>app.className),E.slice(n0));
}
console.log(E);await b.close();})().catch(e=>{console.log(e);process.exit(1)})
