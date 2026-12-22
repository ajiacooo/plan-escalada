const vm=require('vm'),fs=require('fs'),assert=require('assert');assert.deepStrictEqual=(x,y)=>assert.strictEqual(JSON.stringify(x),JSON.stringify(y));
function load(f){
 const ctx={document:{addEventListener(){},getElementById(){return null;},activeElement:null},window:{addEventListener(){},scrollTo(){}},location:{hash:''},localStorage:{getItem(){return null;},setItem(){}},navigator:{},crypto:{randomUUID:()=>'x'},console,setTimeout,clearTimeout,Date,Math,JSON,Promise};
 ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(f,ctx);return ctx.T;}
const T=load(require('./load').code());
const base={id:'a',nombre:'T',peso:60,anios:4,boulder:'V5',roca:'5.11a',foco:'boulder',dias:[0,1,2,3,4],freq:'nunca',inicio:'2026-01-05',hang:'si',quierePesas:'si',pesasAcceso:'gimnasio',quiereYoga:'si',test:10};
const mk=o=>T.normAthlete(Object.assign({},base,o));
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const plan=(a,from,n)=>T.generatePlan(a,n||16,false,{from:from||0,today:D('2026-01-05')});
const sess=(a,p)=>{const out=[];p.weeks.forEach(w=>w.days.forEach((e,d)=>{if(e.k==='descanso'||e.k==='parada'||e.k==='evento')return;const c=T.content(e,w,a,w.lvl.lvl);out.push({w,e,d,c,txt:JSON.stringify(c.secs)});}));return out;};
const has=(s,h)=>s.c.secs.some(x=>x.h===h||x.h.indexOf(h)===0);
const interm=o=>mk(Object.assign({boulder:'V5',roca:'5.11a'},o||{}));

// (a) alternancia
{
 const a=interm({foco:'boulder'});const p=plan(a,0,12);
 const seq=[];let per=[];
 p.weeks.forEach(w=>{const f=w.days.filter(e=>e.k==='fuerza'&&!e.m);per.push(f.length);f.forEach(e=>seq.push(e.alt));});
 assert(per.some(n=>n>=2),'hay semanas con 2+ fuerzas');
 for(let i=1;i<seq.length;i++)assert.notStrictEqual(seq[i],seq[i-1],'alterna entre sesiones y semanas (2/sem)');
 assert(seq.indexOf('dedos')>=0&&seq.indexOf('piernas')>=0);
 // contenido
 const ss=sess(a,p).filter(s=>s.e.k==='fuerza'&&s.e.alt&&!s.e.test);
 ss.forEach(s=>{
  if(s.e.alt==='dedos'){assert(has(s,'Dedos y tracción')&&has(s,'Hangboard')&&!has(s,'Piernas y potencia'));assert(/Dominadas lastradas/.test(s.txt)&&/Lunges en campus/.test(s.txt)&&/dominadas de potencia/.test(s.txt));assert(!/Campus ladder/.test(s.txt));assert(/7 s colgado y 53 s/.test(s.txt));}
  else{assert(has(s,'Piernas y potencia')&&!has(s,'Hangboard'));assert(/Arrancada/.test(s.txt)&&/sumo/.test(s.txt)&&/Pantorrilla a una pierna/.test(s.txt)&&/Caminar en talones/.test(s.txt));}
  assert(has(s,'Boulder'));
  assert(/programa ajustado del grupo \(T4C \+ UNAL\)/.test(s.c.src));
 });
 // 1 sola por semana (DUP, roca cada 8 días)
 const a1=interm({freq:'8',foco:'ambos'});const p1=plan(a1,0,12);
 const s1=[];p1.weeks.forEach(w=>{const f=w.days.filter(e=>e.k==='fuerza'&&!e.m);if(w.type==='train'&&f.length===1)s1.push({i:w.i,alt:f[0].alt});});
 assert(s1.length>=6);
 for(let i=1;i<s1.length;i++)if(s1[i].i===s1[i-1].i+1)assert.notStrictEqual(s1[i].alt,s1[i-1].alt);
 // avanzado: campus ladder solo en avanzado
 const av=mk({boulder:'V10',roca:'5.13b'});const sv=sess(av,plan(av,0,8)).filter(s=>s.e.alt==='dedos'&&!s.e.test);
 assert(sv.length&&sv.every(s=>/Campus ladder/.test(s.txt)));
 console.log('(a) OK alternancia: 2/sem y 1/sem; secuencias',seq.slice(0,8).join(','),'| 1/sem',s1.slice(0,4).map(x=>x.alt).join(','));
}
// (b) principiante
{
 const a=mk({boulder:'V2',roca:'5.10a',anios:2});const p=plan(a,0,16);const ss=sess(a,p);
 assert.strictEqual(p.lvl.lvl,'principiante');
 p.weeks.forEach(w=>w.days.forEach(e=>assert(!e.alt)));
 const cl=ss.filter(s=>['tecnica','fuerza','resistencia','potres','aerobica','descarga'].indexOf(s.e.k)>=0);
 assert(cl.length>10);cl.forEach(s=>{assert(has(s,'Core'),s.e.k);assert(/Elevaciones de rodillas colgado/.test(s.txt)&&/Supermans/.test(s.txt)&&/Plancha escaladora/.test(s.txt)&&/Crunch/.test(s.txt));});
 ss.forEach(s=>assert(!/Lunges en campus|Campus ladder|dobles en campus/.test(s.txt),'sin campus'));
 const din=ss.filter(s=>has(s,'Dinámicos y coordinación'));assert(din.length);din.forEach(s=>assert(/Sin campus/.test(s.txt)&&/presas grandes/.test(s.txt)&&/toques/.test(s.txt)));
 const pe=ss.filter(s=>s.e.k==='pesas');assert(pe.length&&pe.every(s=>/Pantorrillas/.test(s.txt)));
 console.log('(b) OK principiante: sin alternancia,',cl.length,'sesiones con core, sin campus');
}
// (c) bloque dinámicos
{
 const cnt=(a)=>{const ss=sess(a,plan(a,0,12)).filter(s=>['tecnica','fuerza','potres'].indexOf(s.e.k)>=0&&!s.e.m&&!s.e.lite&&!s.e.reen&&!s.e.test);return{n:ss.length,d:ss.filter(s=>has(s,'Dinámicos y coordinación')).length};};
 let r=cnt(interm({estilo:'competencia',dinamicos:'alta'}));assert(r.n&&r.d===r.n,'competencia');
 r=cnt(interm({estilo:'ambos',dinamicos:'media'}));assert(r.d===r.n&&r.n>0,'ambos');
 r=cnt(interm({estilo:'clasica',dinamicos:'baja'}));assert(r.d===r.n&&r.n>0,'clasica+baja');
 r=cnt(interm({estilo:'clasica',dinamicos:'media'}));assert.strictEqual(r.d,0);assert(r.n>0);
 r=cnt(interm({estilo:'clasica',dinamicos:'alta'}));assert.strictEqual(r.d,0);
 const get=a=>{const x=sess(a,plan(a,0,12)).filter(s=>has(s,'Dinámicos y coordinación'))[0];x.txt=x.c.secs.find(q=>q.h==='Dinámicos y coordinación').l.join('|');return x;};
 let s=get(interm({estilo:'competencia'}));assert(/Dynos/.test(s.txt)&&/3-6 bloques de estilo competencia, máximo 4 pegues/.test(s.txt)&&/run and jump/.test(s.txt)&&/volúmenes/.test(s.txt)&&!/campus/.test(s.txt));
 s=get(mk({boulder:'V10',roca:'5.13b',estilo:'competencia'}));assert(/Dinámicos dobles en campus/.test(s.txt)&&/mínimo 5 bloques/.test(s.txt)&&/4 min por bloque/.test(s.txt)&&/cambio de dirección/.test(s.txt));
 s=get(mk({boulder:'V2',roca:'5.10a',anios:2,estilo:'competencia'}));assert(/Sin campus/.test(s.txt));
 // resistencia con 4x4 de estilo competencia
 const rs=sess(interm({estilo:'competencia',foco:'ambos'}),plan(interm({estilo:'competencia',foco:'ambos'}),6,8)).filter(x=>x.e.k==='resistencia');
 assert(rs.length&&rs.every(x=>/4×4 de boulder puede hacerse con bloques de estilo competencia/.test(x.txt)));
 // por defecto
 assert.strictEqual(T.normAthlete({foco:'roca'}).estilo,'clasica');assert.strictEqual(T.normAthlete({foco:'boulder'}).estilo,'ambos');assert.strictEqual(T.normAthlete({foco:'ambos'}).estilo,'ambos');
 console.log('(c) OK bloque presente/ausente y contenido por nivel');
}
// (d) restricciones
{
 const txtAll=a=>{const ss=sess(a,plan(a,0,12));return ss;};
 ['dedos','hombro'].forEach(z=>{
  const a=mk({boulder:'V10',roca:'5.13b',estilo:'competencia',lesAct:{[z]:'limita'}});
  const ss=txtAll(a);const dn=ss.filter(s=>has(s,'Dinámicos y coordinación'));assert(dn.length,z);
  dn.forEach(s=>{const sec=s.c.secs.find(x=>x.h==='Dinámicos y coordinación').l.join('|');assert(/solo a presas grandes/.test(sec)&&!/campus.*doble|Dinámicos dobles en campus/.test(sec),z);});
  ss.forEach(s=>assert(!/Lunges en campus|Campus ladder/.test(s.txt),z+' sin campus'));
 });
 ['rodilla','tobillo'].forEach(z=>{
  const a=mk({boulder:'V5',roca:'5.11a',estilo:'competencia',lesAct:{[z]:'limita'}});
  const ss=txtAll(a);const dn=ss.filter(s=>has(s,'Dinámicos y coordinación'));assert(dn.length);
  ss.forEach(s=>{assert(!/Saltos|correr y saltar|Dynos|zancadas con salto|Dominadas con salto/.test(s.txt.replace(/sin saltos/gi,'')),z+' sin saltos: '+s.txt.match(/.{20}(Saltos|Dynos).{20}/));});
  assert(dn.every(s=>/sin saltos ni caídas desde altura; baja destrepando/.test(s.txt)));
  const np=mk({boulder:'V5',roca:'5.11a',pesasAcceso:'no',lesAct:{[z]:'limita'}});
  sess(np,plan(np,0,12)).forEach(s=>assert(!/Saltos a cajón|zancadas con salto/.test(s.txt)));
 });
 console.log('(d) OK restricciones: presas grandes/sin campus; sin saltos');
}
// (e) sin pesas
{
 const a=interm({pesasAcceso:'no',quierePesas:'no'});const pl=sess(a,plan(a,0,12)).filter(s=>s.e.alt==='piernas'&&!s.e.test);assert(pl.length);
 pl.forEach(s=>assert(/Sin pesas: variante con peso corporal/.test(s.txt)&&/Saltos a cajón/.test(s.txt)&&/zancadas con salto/.test(s.txt)&&/sentadilla búlgara/i.test(s.txt)&&/Pantorrilla a una pierna con peso corporal/.test(s.txt)&&!/Arrancada|Peso muerto/.test(s.txt)));
 const b=interm({pesasAcceso:'gimnasio'});sess(b,plan(b,0,12)).filter(s=>s.e.alt==='piernas'&&!s.e.test).forEach(s=>assert(/Arrancada/.test(s.txt)&&!/Sin pesas/.test(s.txt)));
 console.log('(e) OK variante de piernas sin pesas');
}
// (f) movilidad
{
 const yogaPer=a=>plan(a,0,12).weeks.filter(w=>w.type==='train').map(w=>w.days.filter(e=>e.k==='yoga').length);
 let n=yogaPer(interm({flex:'baja'}));assert(n.every(x=>x===2),'baja 2 '+n);
 n=yogaPer(interm({flex:'media'}));assert(n.every(x=>x===1));n=yogaPer(interm({flex:'alta'}));assert(n.every(x=>x===1));
 const ys=a=>sess(a,plan(a,0,12)).filter(s=>s.e.k==='yoga');
 const ag=a=>ys(a).filter(s=>has(s,'Agarres específicos'));
 assert(ys(interm({})).every(s=>/Butcher block/.test(s.txt)&&/Crab lift/.test(s.txt)||s.e.short));
 assert(ag(interm({flex:'media'})).length>0);assert(ag(mk({boulder:'V10',roca:'5.13b'})).length>0);
 assert.strictEqual(ag(mk({boulder:'V2',roca:'5.10a',anios:2})).length,0);
 assert.strictEqual(ag(interm({lesAct:{dedos:'limita'}})).length,0);
 assert(ys(interm({})).length>0&&ys(interm({lesAct:{dedos:'limita'}})).length>0);
 console.log('(f) OK movilidad: 2/sem baja, 1/sem media-alta; agarres solo interm/avanz sin restricción de dedos');
}
// (g) Hörst
{
 const a=interm({horst:{mental:20,tecnica:30,fisica:35}});
 const p=plan(a,0,1);const dg=T.diagnose(a,p,p.weeks[0]);const it=dg.find(x=>/Área a priorizar/.test(x.t));assert(it&&/Mental/.test(it.t)&&!/Técnica|Física/.test(it.t));
 assert(sess(a,plan(a,0,8)).filter(s=>s.e.k==='tecnica'&&!s.e.reen).every(s=>has(s,'Práctica deliberada')));
 const b=interm({horst:{mental:40,tecnica:30,fisica:12}});const pb=plan(b,0,1);
 assert(/Física/.test(T.diagnose(b,pb,pb.weeks[0]).find(x=>/Área a priorizar/.test(x.t)).t));
 assert(sess(b,plan(b,0,8)).every(s=>!has(s,'Práctica deliberada')));
 const c=interm({horst:{mental:20,tecnica:20,fisica:35}});const pc=plan(c,0,1);assert(/Mental y Técnica/.test(T.diagnose(c,pc,pc.weeks[0]).find(x=>/Área a priorizar/.test(x.t)).t));
 const d=interm({horst:{mental:20,tecnica:null,fisica:35}});assert(!T.diagnose(d,plan(d,0,1),plan(d,0,1).weeks[0]).some(x=>/Área a priorizar/.test(x.t)));
 assert.deepStrictEqual(T.normAthlete({horst:{mental:99,tecnica:'x',fisica:-1}}).horst,{mental:null,tecnica:null,fisica:null});
 console.log('(g) OK Hörst: marca el área más baja (y empates), práctica deliberada si mental/técnica');
}
// (h) tests completos
{
 assert.strictEqual(T.kgFromUnit('100','lb'),45.36);assert.strictEqual(T.kgFromUnit('30','kg'),30);assert.strictEqual(T.kgFromUnit('','lb'),null);
 assert.strictEqual(T.kgFromUnit('220,5','lb'),100.02);
 assert.strictEqual(T.gripAsym({regI:20,regD:25})[0].weak,'izquierdo');assert(Math.abs(T.gripAsym({regI:20,regD:25})[0].pct-20)<1e-9);
 assert.strictEqual(T.gripAsym({regI:20,regD:22}).length,0);assert.strictEqual(T.gripAsym({regI:20,regD:22.4}).length,1);assert.strictEqual(T.gripAsym({regI:25,regD:null}).length,0);
 const tt=k=>Object.assign({unidad:'lb',sentadilla:'si'},k);
 const r1={fecha:'2026-02-09',kg:5,tests:tt({circI:20,circD:20,reg20I:30,reg20D:40,puente:30,plancha:60})};
 const r2={fecha:'2026-03-23',kg:6,tests:tt({circI:22,circD:21,reg20I:33,reg20D:42,puente:40,plancha:70})};
 const a=interm({revisiones:[r1,r2]});
 assert.strictEqual(a.revisiones[1].tests.circI,22);assert.strictEqual(a.revisiones[0].tests.unidad,'lb');
 assert.deepStrictEqual(T.normAthlete(JSON.parse(JSON.stringify(a))),a);
 const p=plan(a,0,1);const dg=T.diagnose(a,p,p.weeks[0]);
 const ev=dg.find(x=>/Tests completos/.test(x.t));assert(ev&&/antes/.test(ev.x));
 const as=dg.find(x=>x.t==='Asimetría');assert(as&&/Regleta 20 mm/.test(as.x)&&/priorizar|Prioriza/.test(as.x));
 // revisión sin tests / tests vacíos
 const b=interm({revisiones:[{fecha:'2026-02-09',kg:5},{fecha:'2026-03-09',tests:{circI:''}}]});assert.strictEqual(b.revisiones[0].tests,null);assert.strictEqual(b.revisiones[1].tests,null);
 // agarres específicos con aviso de asimetría
 const ys=sess(a,plan(a,0,12)).filter(s=>s.e.k==='yoga'&&has(s,'Agarres específicos'));assert(ys.length&&ys.every(s=>/Asimetría en regleta 20 mm/.test(s.txt)));
 // CSV: columnas al final
 const csv=T.csvAthletes([a]).split('\n');assert(/tests_completos,dias_bloqueados,movimientos,cambios_vistos,proyectos,no_hechas,lugar_fuerza,lugares_por_fecha,extras,meta_grado_boulder,meta_grado_roca,encadenes_total$/.test(csv[0]));assert(/2026-02-09:/.test(csv[1])&&/reg20I=30/.test(csv[1]));
 console.log('(h) OK tests completos: lb→kg, asimetría >10 %, evolución, CSV');
}
// (i) perfil antiguo
{
 const old={id:'x',nombre:'Viejo',peso:70,anios:3,boulder:'V4',roca:'5.10c',foco:'roca',dias:[0,2,4],freq:'15',diaRoca:6,inicio:'2025-01-06',flex:'baja',hang:'si'};
 const a=T.normAthlete(JSON.parse(JSON.stringify(old)));
 assert.strictEqual(a.estilo,'clasica');assert.strictEqual(a.dinamicos,'media');assert.deepStrictEqual(a.horst,{mental:null,tecnica:null,fisica:null});assert.strictEqual(a.nuevoVisto,false);
 assert.strictEqual(a.nombre,'Viejo');assert.deepStrictEqual(a.rocaDias,[6]);
 assert.strictEqual(T.normAthlete(Object.assign({},old,{foco:'ambos'})).estilo,'ambos');
 const f=T.athleteToForm(a);assert.strictEqual(f.estilo,'clasica');assert.strictEqual(f.horst.mental,'');
 const saved=T.normAthlete(Object.assign({},f,{id:'x',nuevoVisto:true}));assert.strictEqual(saved.nuevoVisto,true);
 const p=plan(a,0,16);assert(p.weeks.length===16);
 console.log('(i) OK perfil antiguo: valores por defecto; nuevoVisto false hasta guardar');
}
console.log('TEST13 OK');
