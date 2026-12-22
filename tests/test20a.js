/* Los perfiles existentes generan el mismo plan (24 semanas) y el asistente crea el mismo perfil que el formulario único anterior.
   Las huellas se tomaron de la versión anterior a la sección 20. */
const vm=require('vm'),assert=require('assert');
const L=require('./load'),golden=require('./golden'),H=require('./harness');
const ctx={document:{addEventListener(){},getElementById(){return null;},activeElement:null},window:{addEventListener(){},scrollTo(){}},location:{hash:''},localStorage:{getItem(){return null;},setItem(){}},navigator:{},crypto:{randomUUID:()=>'x'},console,setTimeout,clearTimeout,Date,Math,JSON,Promise};
ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(L.code('normAthlete,generatePlan,content'),ctx);const T=ctx.T;
const START='2026-01-05',J=JSON.stringify;
const LV=[{boulder:'V1',roca:'5.9',anios:1},{boulder:'V5',roca:'5.11a',anios:4},{boulder:'V10',roca:'5.13b',anios:10}];
const EX=[{},{freq:'8',rocaDias:[5,6]},{freq:'15',dias:[0,1,2,3,4],foco:'roca'},{meses:[2],evento:'2026-03-10'},{lesAct:{codo:'limita',rodilla:'leve',dedos:'rehab'}},
 {paradas:[{ini:'2026-02-02',fin:'2026-02-20',motivo:'viaje'}]},{paradas:[{ini:'2026-02-09',fin:'2026-03-15',motivo:'lesion',zona:'dedos'}],foco:'boulder'},
 {paradas:[{ini:'2026-01-19',fin:'2026-02-06',motivo:'viaje',tipo:'sinmuro',equipo:['tabla','barra'],lugar:'ambos'}]},
 {metasFuerza:true,metas:['tr','up','pa','tc','pl','cc'],metasNivel:{lastKg:20,lastReps:3,pierna:'pbanca'},metasMov:['talon','caida']},
 {flex:'baja',lugarFuerza:'parque',estilo:'competencia',dinamicos:'baja',bloqueos:[{ini:'2026-01-12',fin:'2026-01-13'}],extras:[{fecha:'2026-01-10',k:'pesas'}]}];
let n=0;
for(const lv of LV)for(const ex of EX){
 const a=T.normAthlete(Object.assign({id:'a',nombre:'T',peso:62,foco:'ambos',dias:[0,2,4],freq:'nunca',inicio:START,hang:'si',test:10,dominadas:12},lv,ex));
 const ws=T.generatePlan(a,24,false,{today:new Date(2026,0,5)}).weeks;
 const txt=J(ws.map(w=>[w.pk,w.label,w.type,w.cw,w.ciclo,w.days,w.notes,w.warns,w.test,w.revision]));
 const ses=[];ws.forEach(w=>w.days.forEach(e=>{if(e.k!=='descanso'&&e.k!=='parada'){const c=T.content(e,w,a,w.lvl.lvl);ses.push([c.name,c.min,c.secs,c.why]);}}));
 golden.same('plan-'+n,txt+J(ses),J(ex));n++;
}
console.log('plan sin cambios en',n,'perfiles (24 semanas)');

/* perfil nuevo: se rellena lo que ve la persona y se envía; el resto queda por defecto */
(async()=>{
 const casos=[
  {'f-nombre':'Ana','f-peso':'55','f-inicio':START},
  {'f-nombre':'Beto','f-peso':'70.5','f-anios':'3','f-boulder':'V4','f-roca':'5.11a','f-foco':'roca','f-dia-0':false,'f-dia-1':true,'f-freq':'8','f-rd-5':false,'f-rd-6':true,'f-inicio':START,'f-evento':'2026-04-04',
   'f-les-codo':'leve','f-prev-dedos':'6-12','f-flex':'baja','f-lesdetalle':'codo derecho','f-dolordedos':'aveces','f-chasquido':'si','f-estilo':'competencia','f-dinamicos':'baja','f-hang':'no','f-lugar':'parque','f-quierepesas':'no','f-quiereyoga':'no','f-pieplano':'si','f-subepeso':'si','f-notas':'ninguna'}];
 let i=0;
 for(const v of casos){
  const app=await H.boot({hash:'#plan'});
  await app.click('new');await app.go('perfil');
  for(const k in v)await app.type(k,v[k],'fperfil');
  await app.submit('fperfil');
  const saved=JSON.parse(app.store.ep_athletes||'[]');
  assert.strictEqual(saved.length,1,'se guardó '+J(app.errors()));
  const a=saved[0];delete a.id;
  golden.same('perfil-nuevo-'+i++,J(a));
 }
 console.log('asistente = formulario anterior en',casos.length,'casos');
 process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
