/* Sección 21: «hoy estoy en roca» para cualquier perfil, sugerencia del día y reacomodo de la semana. */
const assert=require('assert'),H=require('./harness');
const J=JSON.stringify,eq=(a,b,m)=>assert.strictEqual(J(a),J(b),m);
const NAMES='S,normAthlete,generatePlan,content,rocaSugerida,buildProfile,athleteToForm,athleteToRow,rowToAthlete,isHard,GYM_K,fd,pd,addDays,normLog,athletes';
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return fd(d);};
const START='2026-01-05';   /* lunes */

async function main(){
const T=(await H.boot({names:NAMES})).T;
const mk=o=>T.normAthlete(Object.assign({id:'a1',nombre:'T',peso:60,anios:4,boulder:'V5',roca:'5.11a',foco:'ambos',dias:[0,1,2,3,4],freq:'nunca',inicio:START,hang:'si',test:10},o));
const plan=(a,n)=>T.generatePlan(a,n||10,false,{today:D(START)}).weeks;
const flat=ws=>[].concat(...ws.map(w=>w.days));

/* ---- cualquier perfil, cualquier día ---- */
{const PERFILES=[{},{foco:'boulder',boulder:'V1',roca:'5.9'},{boulder:'V10',roca:'5.13b',dias:[0,1,2,3,4,5,6]},{freq:'8',rocaDias:[5,6]},{freq:'8',rocaDias:[6,0]},{freq:'15',rocaDias:[5],dias:[0,2,4]},
  {meses:[1,2]},{evento:add(START,38)},{lesAct:{dedos:'limita'}},{metasFuerza:true,metas:['tr'],metasMov:['caida','talon']},{salidas:[{ini:add(START,10),fin:add(START,12)}]},
  {paradas:[{ini:add(START,14),fin:add(START,30),motivo:'viaje'}]},{paradas:[{ini:add(START,14),fin:add(START,30),motivo:'viaje',tipo:'sinmuro',equipo:['tabla']}]},{quierePesas:'no',quiereYoga:'no',dias:[1]}];
 let n=0;
 for(const o of PERFILES){
  const a=mk(o),base=flat(plan(a));
  for(let k=0;k<49;k++)for(const obj of ['proyecto','volumen','suave']){
   const f=add(START,k);if(f===a.evento)continue;
   const b=mk(Object.assign({},o,{rocaHoy:[{fecha:f,obj:obj}]})),ws=plan(b),days=flat(ws),e=days[k],m=J([o,f,obj]);n++;
   assert.strictEqual(e.k,'roca',m);assert(e.hoy,m);
   const w=ws[Math.floor(k/7)],c=T.content(e,w,b,w.lvl.lvl);
   assert(c.secs.some(s=>s.ej.length&&!s.seg&&s.h!=='Calentamiento'),'hay qué hacer '+m);
   if(obj==='suave')assert(!/hasta \d pegues/.test(J(c.secs)),m);
   /* lo ya pasado no cambia de sesión */
   for(let x=0;x<k;x++)assert.strictEqual(days[x].k,base[x].k,'cambió el pasado '+x+' '+m);
   /* 48 h: ni Fuerza ni pesas al día siguiente, y nada duro pegado */
   const nx=days[k+1];if(nx.k!=='roca'){assert(nx.k!=='pesas'&&!T.isHard(nx),'día siguiente '+nx.k+' '+m);}
   /* las semanas posteriores a la siguiente quedan igual */
   for(let x=(Math.floor(k/7)+2)*7;x<days.length;x++)assert.strictEqual(days[x].k,base[x].k,m);
   /* la roca del patrón de esa semana no desaparece */
   const w0=Math.floor(k/7)*7;for(let x=w0;x<w0+7;x++)if(base[x].k==='roca')assert.strictEqual(days[x].k,'roca','se perdió la salida '+m);
  }
 }
 console.log('(a) OK',n,'combinaciones');}

/* ---- numeración con la salida del fin de semana, bloqueos y evento ---- */
{const o={freq:'8',rocaDias:[5,6]},w=plan(mk(Object.assign({},o,{rocaHoy:[{fecha:add(START,4),obj:'proyecto'}]})),1)[0];
 eq(w.days.slice(4).map(e=>[e.k,e.n,e.total]),[['roca',1,3],['roca',2,3],['roca',3,3]]);
 const f=add(START,2);
 assert.notStrictEqual(plan(mk({rocaHoy:[{fecha:f,obj:'volumen'}],bloqueos:[{ini:f}]}),1)[0].days[2].k,'roca');
 assert.strictEqual(plan(mk({evento:f,rocaHoy:[{fecha:f,obj:'volumen'}]}),1)[0].days[2].k,'evento');
 console.log('(b) OK numeración, bloqueo y evento');}

/* ---- datos: limpieza, ida y vuelta, y editar el perfil no borra la marca ---- */
{const a=mk({rocaHoy:[{fecha:'x'},null,{fecha:START,obj:'proyecto'},{fecha:START,obj:'zz'}]});
 eq(a.rocaHoy,[{fecha:START,obj:'volumen'}]);eq(mk({}).rocaHoy,[]);
 eq(T.rowToAthlete(T.athleteToRow(a)).rocaHoy,a.rocaHoy);
 eq(T.buildProfile(T.athleteToForm(a),a.id,a).rocaHoy,a.rocaHoy);
 console.log('(c) OK datos');}

/* ---- sugerencia ---- */
{const a=mk({}),W=x=>Object.assign({mon:D(START),days:Array(7).fill({k:'descanso'}),inj:plan(a,1)[0].inj,stop:[]},x);
 const log=o=>T.normLog(Object.assign({id:'l',athleteId:'a1',fecha:START,tipo:'yoga',rpe:3},o));
 const s=(w,prev,logs,b)=>T.rocaSugerida(b||a,W(w),1,prev||{k:'descanso'},logs||[]).obj;
 assert.strictEqual(s({}),'proyecto');
 assert.strictEqual(s({},{k:'fuerza'}),'volumen');
 assert.strictEqual(s({},{k:'fuerza'},[log({})]),'proyecto','manda lo registrado');
 assert.strictEqual(s({},{k:'fuerza'},[],mk({omitidas:[START]})),'proyecto','ayer no la hizo');
 assert.strictEqual(s({},null,[log({tipo:'fuerza',rpe:7})]),'volumen');
 assert.strictEqual(s({},{k:'roca'}),'volumen');
 assert.strictEqual(s({},null,[log({dolor:5,zona:'dedos'})]),'suave');
 assert.strictEqual(s({deload:true}),'suave');assert.strictEqual(s({exam:true}),'suave');
 assert.strictEqual(s({},null,[],mk({evento:add(START,3)})),'suave');
 const r=mk({lesAct:{dedos:'limita'}});assert.strictEqual(s({inj:plan(r,1)[0].inj},null,[],r),'suave');
 console.log('(d) OK sugerencia');}

/* ---- pantalla: marcar, cambiar objetivo, deshacer, quitar ---- */
{const now=new Date(),td=fd(now),mon=add(td,-((now.getDay()+6)%7));
 for(const o of [{dias:[0,1,2,3,4,5,6]},{dias:[(now.getDay()+8)%7]},{bloqueos:[{ini:td}]},{extras:[{fecha:td,k:'yoga'}],dias:[]},{paradas:[{ini:td,motivo:'viaje'}]},{freq:'8',rocaDias:[(now.getDay()+6)%7]}]){
  const app=await H.boot({names:NAMES,store:{ayudaVista:'1',ep_athletes:J([mk(Object.assign({inicio:add(mon,-21),cambiosVistos:9},o))])}});await app.go('plan');
  const hoy=()=>{const h=app.html(),i=h.indexOf('id="hoy"');return h.slice(i,h.indexOf('id="adherencia"',i));},me=()=>JSON.parse(app.store.ep_athletes)[0];
  const patron=o.freq==='8',antes=me();
  if(!patron){assert(/data-act="rocahoy"/.test(hoy()),'botón '+J(o));await app.click('rocahoy');
   assert.strictEqual(me().rocaHoy.length,1);assert.strictEqual(me().rocaHoy[0].fecha,td);
   assert(/Sugerencia para hoy/.test(hoy())&&/Calentamiento/.test(hoy())&&/data-act="tstart"/.test(hoy())&&!/data-act="rocahoy"/.test(hoy()));eq(me().bloqueos,[]);}
  await app.click('rocaobj',{'data-obj':'suave'});assert.strictEqual(me().rocaHoy[0].obj,'suave');assert(/data-obj="suave" aria-pressed="true"/.test(hoy())&&/Roca tranquila/.test(hoy()));
  await app.click('rocaobj',{'data-obj':'proyecto'});assert(/data-obj="proyecto" aria-pressed="true"/.test(hoy()));
  await app.click('undo');assert.strictEqual(me().rocaHoy[0].obj,'suave');
  await app.click('rocano');eq(me().rocaHoy,[]);assert.strictEqual(/data-act="rocahoy"/.test(hoy()),!patron);
  if(!patron){await app.click('rocahoy');await app.click('undo');eq(me().rocaHoy,[]);
   await app.click('rocahoy');await app.click('blocktoday');eq(me().rocaHoy,[]);assert(/no puedes entrenar|Estás en parada/.test(hoy()));
   await app.click('undo');assert.strictEqual(me().rocaHoy.length,1);}
 }
 console.log('(e) OK pantalla');}
}
main().catch(e=>{console.error(e);process.exit(1);});
