/* Sección 22: cambiar un descanso por una sesión de muro y reacomodar la semana. */
const assert=require('assert'),H=require('./harness');
const J=JSON.stringify,eq=(a,b,m)=>assert.strictEqual(J(a),J(b),m);
const NAMES='S,normAthlete,generatePlan,content,buildProfile,athleteToForm,athleteToRow,rowToAthlete,isHard,GYM_K,MURO_K';
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return fd(d);};
const START='2026-01-05';   /* lunes */
async function main(){
const T=(await H.boot({names:NAMES})).T;
const mk=o=>T.normAthlete(Object.assign({id:'a1',nombre:'T',peso:60,anios:4,boulder:'V5',roca:'5.11a',foco:'ambos',dias:[0,1,2,3,4],freq:'nunca',inicio:START,hang:'si',test:10},o));
const plan=(a,n)=>T.generatePlan(a,n||10,false,{today:D(START)}).weeks;
const gym=w=>w.days.filter(e=>T.GYM_K.indexOf(e.k)>=0).length;
{const PERFILES=[{},{foco:'boulder',boulder:'V1',roca:'5.9'},{boulder:'V10',roca:'5.13b',dias:[0,1,2,3,4,5,6]},{freq:'8',rocaDias:[5,6]},{freq:'15',rocaDias:[5],dias:[0,2,4]},{meses:[1,2]},{evento:add(START,38)},{lesAct:{dedos:'limita'}},
  {metasFuerza:true,metas:['tr'],metasMov:['caida','talon']},{paradas:[{ini:add(START,14),fin:add(START,30),motivo:'viaje'}]},{paradas:[{ini:add(START,3),fin:add(START,7),motivo:'cierre',tipo:'sinmuro',equipo:['barra']}]},{quierePesas:'no',quiereYoga:'no',dias:[1]},{quierePesas:'no',quiereYoga:'no',dias:[0,2,4]}];
 let n=0,mov=0;
 for(const o of PERFILES){
  const base=plan(mk(o));
  base.slice(0,7).forEach((w0,i)=>w0.days.forEach((e0,d)=>{
   if(e0.k!=='descanso'||e0.pre||e0.bloq)return;
   for(const [k] of T.MURO_K){
    const b=mk(Object.assign({},o,{muro:[{fecha:add(START,i*7+d),k}]})),ws=plan(b),w=ws[i],e=w.days[d],m=J([o,i,d,k]);n++;
    assert(e.muro&&T.GYM_K.indexOf(e.k)>=0,m+e.k);
    const c=T.content(e,w,b,w.lvl.lvl);assert(c.name&&c.secs.some(s=>s.ej.length&&!s.seg&&s.h!=='Calentamiento'),m);assert(!/undefined|NaN/.test(J(c)),m);
    for(let x=0;x<d;x++)assert.strictEqual(w.days[x].k,w0.days[x].k,'cambió el pasado '+m);
    const max=w.days.some(x=>x.k==='roca')?2:3;
    assert(gym(w)<=Math.max(max,gym(w0))||w.warns.some(x=>/más de lo recomendado/.test(x)),'carga '+gym(w0)+'→'+gym(w)+' '+m);
    if(gym(w)===gym(w0))mov++;
    if(T.isHard(e)&&d<6&&T.isHard(w.days[d+1]))assert(w.warns.some(x=>/Cambiaste el descanso/.test(x)),'48 h sin aviso '+m);
    if(d&&T.isHard(e)&&T.isHard(w.days[d-1]))assert(w.warns.some(x=>/Cambiaste el descanso/.test(x)),'ayer duro sin aviso '+m);
    ws.forEach((x,j)=>{if(j!==i&&j!==i+1)eq(x.days.map(y=>y.k),base[j].days.map(y=>y.k),'otra semana '+m);});
   }}));
 }
 assert(n>200&&mov>0);console.log('(a) OK',n,'cambios,',mov,'sin sumar sesiones');}
/* adelantar la misma sesión; bloqueo gana */
{const a={quierePesas:'no',quiereYoga:'no',foco:'boulder',dias:[0,2,4]},w0=plan(mk(a),1)[0],f=w0.days.map((e,d)=>e.k==='fuerza'?d:-1).filter(d=>d>0).pop();
 assert(f>1,w0.days.map(e=>e.k).join());const d=f-1;assert.strictEqual(w0.days[d].k,'descanso');
 const w=plan(mk({...a,muro:[{fecha:add(START,d),k:'fuerza'}]}),1)[0];
 assert.strictEqual(w.days[d].k,'fuerza');assert.strictEqual(w.days[f].k,'descanso');assert.strictEqual(gym(w),gym(w0));assert(w.notes.some(x=>/^Adelantaste/.test(x)));
 assert.strictEqual(plan(mk({...a,muro:[{fecha:add(START,d),k:'fuerza'}],bloqueos:[{ini:add(START,d)}]}),1)[0].days[d].k,'descanso');
 console.log('(b) OK adelantar y bloqueo');}
/* datos */
{const a=mk({muro:[null,{fecha:'x',k:'fuerza'},{fecha:START,k:'zz'},{fecha:START,k:'fuerza'},{fecha:START,k:'tecnica'}]});
 eq(a.muro,[{fecha:START,k:'tecnica'}]);eq(mk({}).muro,[]);eq(T.rowToAthlete(T.athleteToRow(a)).muro,a.muro);eq(T.buildProfile(T.athleteToForm(a),a.id,a).muro,a.muro);
 console.log('(c) OK datos');}
/* pantalla */
{const now=new Date(),td=fd(now),wd=(now.getDay()+6)%7,mon=add(td,-wd);
 const app=await H.boot({names:NAMES,store:{ayudaVista:'1',ep_athletes:J([mk({inicio:add(mon,-21),dias:[(wd+2)%7],quierePesas:'no',quiereYoga:'no'})])}});await app.go('plan');
 const hoy=()=>{const h=app.html(),i=h.indexOf('id="hoy"');return h.slice(i,h.indexOf('id="adherencia"',i));},me=()=>JSON.parse(app.store.ep_athletes)[0];
 for(const [k] of T.MURO_K){
  assert(/Hoy toca descanso/.test(hoy()));assert(hoy().includes('data-k="'+k+'" data-act="muroadd"'),hoy());
  await app.click('muroadd',{'data-date':td,'data-k':k});eq(me().muro,[{fecha:td,k}]);
  assert(/data-act="tstart"/.test(hoy())&&/data-act="murodel"/.test(hoy())&&!/Hoy toca descanso/.test(hoy()));
  await app.click('murodel',{'data-date':td});eq(me().muro,[]);
 }
 await app.click('muroadd',{'data-date':td,'data-k':'fuerza'});await app.click('undo');eq(me().muro,[]);
 await app.click('muroadd',{'data-date':td,'data-k':'fuerza'});await app.click('rocahoy');eq(me().muro,[]);assert.strictEqual(me().rocaHoy.length,1);
 console.log('(d) OK pantalla');}
}
main().catch(e=>{console.error(e);process.exit(1);});
