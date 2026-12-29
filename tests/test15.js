const vm=require('vm'),fs=require('fs'),assert=require('assert');assert.deepStrictEqual=(x,y,m)=>assert.strictEqual(JSON.stringify(x),JSON.stringify(y),m);
let code=require('./load').code();
const k=code.lastIndexOf('}');
code=code.slice(0,k)+'\nObject.assign(globalThis.T,{doseText,reglaTxt,reglaViva,lastLoad,suggestLoad,loadHint,normLog,logToRow,rowToLog,athleteToRow,rowToAthlete,csvLogs,adherence,dayStatus,doneDates,trainSummary,trainLog,trainSteps,trainItems,pendingNews,newsHtml,VERSION_CAMBIOS,dayCell,recentWeeks,todayHtml,viewPlan,viewTrain,S,setData:(a,l)=>{athletes=a;logs=l;mode="local";}});\n}';
const store={};
const ctx={document:{addEventListener(){},getElementById(){return null;},activeElement:null},window:{addEventListener(){},scrollTo(){}},location:{hash:''},localStorage:{getItem(k){return store[k]||null;},setItem(k,v){store[k]=v;},removeItem(k){delete store[k];}},navigator:{},crypto:{randomUUID:()=>'x'},console,setTimeout,clearTimeout,setInterval,clearInterval,Date,Math,JSON,Promise};
ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(code,ctx);const T=ctx.T;
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return fd(d);};
const START='2026-01-05';
const base={id:'a',nombre:'T',peso:60,anios:4,boulder:'V5',roca:'5.11a',foco:'boulder',dias:[0,1,2,3,4],freq:'nunca',inicio:START,hang:'si',quierePesas:'si',pesasAcceso:'gimnasio',quiereYoga:'si',test:10};
const mk=o=>T.normAthlete(Object.assign({},base,o));
const plan=(a,from,n)=>T.generatePlan(a,n||16,false,{from:from||0,today:D(START)});
const LV={principiante:{boulder:'V1',roca:'5.9'},intermedio:{boulder:'V5',roca:'5.11a'},avanzado:{boulder:'V10',roca:'5.13b'}};
const sessions=(a,n)=>{const out=[];plan(a,0,n).weeks.forEach(w=>w.days.forEach((e,d)=>{if(e.k==='descanso'||e.k==='parada')return;out.push({w,e,d,c:T.content(e,w,a,w.lvl.lvl)});}));return out;};
const exs=s=>s.c.secs.flatMap(x=>x.ej);
const CLIMB=['tecnica','fuerza','resistencia','potres','aerobica','descarga','roca','puesta','corta_fuerza','corta_libre'];

/* (a) todo ejercicio completo */
{
 const variants=[{},{foco:'ambos'},{foco:'roca'},{freq:'8',rocaDias:[5,6]},{freq:'15'},{freq:'8',rocaDias:[4,5,6,0]},{meses:[2,3],evento:'2026-04-20'},{hang:'no',pesasAcceso:'no',quierePesas:'no',flex:'baja',piePlano:'si',estilo:'competencia'},
  {lesAct:{dedos:'limita'}},{lesAct:{dedos:'leve',hombro:'rehab'}},{lesAct:{rodilla:'limita',codo:'limita',espalda:'limita'}},{lesAct:{muneca:'leve',tobillo:'limita'}},{paradas:[{ini:'2026-02-02',fin:'2026-03-01',motivo:'lesion',zona:'codo'}]},
  {horst:{mental:10,tecnica:20,fisica:30},proyectos:[{id:'p',nombre:'El rojo',fecha:START}],salidas:[{ini:'2026-03-07',fin:'2026-03-09',obj:'volumen'}]}];
 let n=0,ne=0;const kinds=new Set();
 for(const L in LV)variants.forEach(v=>{const a=mk(Object.assign({},LV[L],v));sessions(a,20).forEach(s=>{n++;kinds.add(s.e.k);
  assert(exs(s).length,s.e.k);
  exs(s).forEach(x=>{ne++;const id=L+' '+s.e.k+' '+x.nombre;
   assert(Number.isInteger(x.series)&&x.series>=1,'series '+id);
   assert((typeof x.reps==='string'&&x.reps)||x.seg>0,'reps/tiempo '+id);
   assert(Number.isFinite(x.descanso)&&x.descanso>=0,'descanso '+id);
   assert(x.como&&x.como.length>=8,'como '+id);assert(x.nombre&&x.id&&x.intensidad,'int '+id);
   assert(/ × |intento|pegue|vía/.test(T.doseText(x)),T.doseText(x));assert(/descanso/.test(T.doseText(x)));
   assert(!/undefined|NaN/.test(T.doseText(x)+x.como+T.reglaTxt(x)),id);
  });
  s.c.secs.forEach(sec=>sec.l.forEach(t=>assert(!/undefined|NaN/.test(t),t)));
 });});
 assert(n>=1000,n);assert(kinds.size>=13,[...kinds]);
 console.log('(a) OK',n,'sesiones,',ne,'ejercicios,',kinds.size,'tipos: todos con series, reps/tiempo, intensidad, descanso y cómo');
}
/* (b) concreción por nivel y mitad en descarga/reentrada */
{
 const first=(L,f,o)=>{const a=mk(Object.assign({},LV[L],o||{}));return sessions(a,30).find(f);};
 const get=(s,re)=>exs(s).find(x=>re.test(x.nombre));
 const fz=L=>{const x=get(first(L,s=>s.e.k==='pesas'&&!s.w.deload&&s.w.pk==='fuerza'),/Press/);return x.series+'x'+x.reps;};
 assert.deepStrictEqual([fz('intermedio'),fz('avanzado')],['4x4','4x5']);
 const pr=get(first('principiante',s=>s.e.k==='pesas'&&!s.w.deload),/Press/);assert.strictEqual(pr.series+'x'+pr.reps,'3x8');
 const dom=L=>{const s=first(L,s=>s.e.k==='fuerza'&&s.e.alt==='dedos'&&!s.e.test&&!s.w.deload);return s&&get(s,/Dominadas lastradas/);};
 assert.strictEqual(dom('intermedio').series+'x'+dom('intermedio').reps,'4x4');assert.strictEqual(dom('avanzado').series+'x'+dom('avanzado').reps,'5x5');assert(!dom('principiante'));
 const lim=L=>{const s=first(L,s=>s.e.k==='fuerza'&&!s.e.test&&!s.e.m&&!s.w.deload);return get(s,/Bloques al límite/);};
 assert.deepStrictEqual(Object.keys(LV).map(L=>[lim(L).series,lim(L).bloque.max]),[[2,4],[4,4],[7,5]]);
 /* descarga */
 for(const L of ['intermedio','avanzado','principiante']){
  const a=mk(LV[L]);const ss=sessions(a,30);
  const nor=ss.find(s=>s.e.k==='tecnica'&&!s.e.lite&&!s.e.test&&!s.w.deload),dl=ss.find(s=>s.e.k==='tecnica'&&s.w.deload);
  assert(nor&&dl,L);
  for(const nm of [/Vías o bloques de técnica/,/Bloques cerca/,/Flexiones/])assert.strictEqual(get(dl,nm).series,Math.max(1,Math.round(get(nor,nm).series/2)),L+nm);
  assert.strictEqual(get(dl,/Bloques o vías progresivos/).series,get(nor,/Bloques o vías progresivos/).series,'calentamiento completo');
  const pn=ss.find(s=>s.e.k==='pesas'&&!s.w.deload&&s.w.pk!=='fuerza'),pd=ss.find(s=>s.e.k==='pesas'&&s.w.deload);
  if(pn&&pd)assert(get(pd,/Press/).series<=2,'pesas descarga');
 }
 /* reentrada */
 const a=mk({paradas:[{ini:'2026-02-02',fin:'2026-02-11',motivo:'viaje'}]});
 const ss=sessions(a,12),re=ss.find(s=>s.e.reen&&!s.e.lite),nor=ss.find(s=>s.e.k==='tecnica'&&!s.e.lite&&!s.e.test&&!s.e.reen&&!s.w.deload);
 assert.strictEqual(get(re,/Vías o bloques/).series,Math.round(get(nor,/Vías o bloques/).series/2));assert.strictEqual(get(re,/Suspensiones suaves/).series,3);
 console.log('(b) OK principiante bajo / intermedio medio / avanzado alto; mitad de series en descarga y reentrada');
}
/* (c) regla de intentos */
{
 let n=0;const seen=new Set();
 for(const L in LV)for(const v of [{},{foco:'roca',estilo:'competencia'},{freq:'8',rocaDias:[5,6]},{foco:'ambos',lesAct:{dedos:'limita'}},{meses:[2],evento:'2026-05-10'},{proyectos:[{id:'p',nombre:'X',fecha:START}]}]){
  sessions(mk(Object.assign({},LV[L],v)),24).filter(s=>CLIMB.includes(s.e.k)).forEach(s=>s.c.secs.forEach(sec=>{
   if(!/Boulder|Parte principal|Dinámicos|Potencia|Resistencia|ARC|Descarga|Proyecto|Volumen|Roca|Sesión|Semana suave/.test(sec.h))return;
   sec.ej.filter(x=>!/hang|regletas|test/.test(x.id)).forEach(x=>{n++;const r=T.reglaTxt(x);assert(r,sec.h+' '+x.nombre);const b=x.bloque;seen.add(b.tipo);
    assert(sec.l.some(t=>t.includes(r)),'la regla se muestra');
    const m=L==='avanzado'?5:4;
    if(b.tipo==='limite'){assert.strictEqual(b.max,m);assert(r.includes('Máximo '+m+' pegues')&&r.includes('3 min')&&r.includes('2 pegues no hay progreso')&&r.includes('máx. 3 intentos del movimiento')&&r.includes('1 pegue completo')&&r.includes('proyecto pendiente')&&r.includes(x.series+' bloque'),r);}
    if(b.tipo==='casi'){assert.strictEqual(b.max,3);assert(/Máximo 3 pegues.*baja un grado/.test(r));}
    if(b.tipo==='tecnica')assert(/1-2 pegues/.test(r)&&/en 2/.test(r)&&/más fácil/.test(r),r);
    if(b.tipo==='din'&&!b.regla){assert.strictEqual(b.max,{principiante:4,intermedio:5,avanzado:6}[L]);assert(r.includes(b.max+' intentos')&&r.includes('1-2 min'));}
    if(b.tipo==='4x4')assert(/cambia ese bloque por uno más fácil/.test(r)&&r.includes(x.series+' vueltas'),r);
    if(b.tipo==='proyecto')assert(/20-30 min/.test(r)&&r.includes('Máximo '+b.max));
    if(b.tipo==='vias')assert(/10 min/.test(r));
   });
  }));
 }
 ['limite','casi','tecnica','din','4x4','proyecto','vias','continuo'].forEach(t=>assert(seen.has(t),t));
 const lx={bloque:{tipo:'limite',max:4,cont:true}};
 assert(/Llevas 2 sin progreso: trabaja el movimiento clave por partes/.test(T.reglaViva(lx,{tries:2})));assert(/4 pegues: márcalo como proyecto/.test(T.reglaViva(lx,{tries:4})));
 assert(/baja un grado/.test(T.reglaViva({bloque:{tipo:'casi',max:3}},{tries:3})));
 console.log('(c) OK',n,'bloques de escalada con su regla y números por tipo y nivel; aviso en vivo');
}
/* (d) carga sugerida y última vez */
{
 const log=(id,fecha,sets,aid)=>T.normLog({id:id,athleteId:aid||'a',fecha:fecha,tipo:'pesas',minutos:40,rpe:6,ejecucion:{sesion:'Pesas',ej:[{id:'press',n:'Press',plan:3,sets:sets}]}});
 const sg=(val,kg)=>T.suggestLoad(T.lastLoad([log('1','2026-02-01',[{i:1,kg:kg,val:val}])],'a','press'));
 assert.strictEqual(sg('facil',20).kg,22.5);assert.strictEqual(sg('justo',20).kg,20);assert.strictEqual(sg('fallo',20).kg,17.5);assert.strictEqual(sg('',20).kg,20);
 assert.strictEqual(sg('facil',null).txt,'+1 repetición');assert.strictEqual(sg('fallo',-5).kg,-7.5);
 const logs=[log('1','2026-02-01',[{i:1,kg:20,val:'justo'}]),log('2','2026-02-08',[{i:1,kg:30,val:'justo'},{i:2,kg:32,val:'facil'}]),log('3','2026-02-10',[{i:1,kg:99}],'otro')];
 const l=T.lastLoad(logs,'a','press');assert.deepStrictEqual([l.fecha,l.kg,l.val],['2026-02-08',32,'facil']);
 assert(/Última vez: 32,0 kg \(Fácil\).*34,5 kg/.test(T.loadHint(l)),T.loadHint(l));assert.strictEqual(T.lastLoad(logs,'a','nada'),null);assert.strictEqual(T.loadHint(null),'');
 console.log('(d) OK Fácil +2,5 / Justo igual / Al fallo −2,5 y «Última vez»');
}
/* (e) proyecto pendiente */
{
 const a0=mk({});assert.deepStrictEqual([a0.proyectos,a0.omitidas],[[],[]]);
 const a=mk({proyectos:[{id:'p1',nombre:'Bloque <b>rojo',fecha:'2026-01-06',intentos:4}]});
 const back=T.rowToAthlete(T.athleteToRow(a));assert.deepStrictEqual(back.proyectos,a.proyectos);
 const f=sessions(a,4).filter(s=>s.e.k==='fuerza'&&!s.e.test);assert(f.length);
 f.forEach(s=>{const sec=s.c.secs.find(x=>x.h==='Proyectos pendientes');assert(sec&&sec.ej[0].proyId==='p1'&&/Bloque <b>rojo/.test(sec.ej[0].nombre));assert(s.c.secs.indexOf(sec)<s.c.secs.findIndex(x=>/^Boulder/.test(x.h)));});
 assert(sessions(a,4).filter(s=>s.e.k!=='fuerza').every(s=>!s.c.secs.some(x=>x.h==='Proyectos pendientes')));
 assert(sessions(mk({proyectos:[{id:'p1',nombre:'F',fecha:'2026-03-02'}]}),4).every(s=>!s.c.secs.some(x=>x.h==='Proyectos pendientes')),'no antes de guardarlo');
 assert(!sessions(a0,4).some(s=>s.c.secs.some(x=>x.h==='Proyectos pendientes')));
 T.setData([a],[]);T.S.sel='a';
 console.log('(e) OK proyecto pendiente se conserva y aparece en las siguientes sesiones de fuerza');
}
/* (f) registro creado al terminar */
{
 const a=mk({});const s=sessions(a,3).find(s=>s.e.k==='pesas');
 const t={aid:'a',k:'pesas',nombre:s.c.name,planDate:'2026-01-08',date:'2026-01-08',t0:1000,t1:1000+47*60000+20000,secs:s.c.secs,done:{},blocks:{},end:{fecha:'2026-01-08',minutos:'47',rpe:'7',dolor:'2',zona:'codo',nota:'bien'}};
 const items=T.trainItems(t),press=items.find(i=>/Press/.test(i.x.nombre));t.done[press.k]={0:{done:true,kg:'20',val:'facil'},1:{done:true,kg:'22.5',val:'justo'}};
 const l=T.trainLog(t,'L1');
 assert.deepStrictEqual([l.tipo,l.minutos,l.rpe,l.dolor,l.zona,l.fecha],['pesas',47,7,2,'codo','2026-01-08']);
 assert.strictEqual(l.ejecucion.durReal,47);assert.strictEqual(l.ejecucion.seriesHechas,2);assert.strictEqual(l.ejecucion.seriesPlan,items.filter(i=>!i.x.opcional).reduce((n,i)=>n+i.x.series,0));
 assert.deepStrictEqual(l.ejecucion.ej[0].sets.map(x=>[x.kg,x.val]),[[20,'facil'],[22.5,'justo']]);
 const row=T.logToRow(l);assert(row.data.ejecucion);assert.deepStrictEqual(T.rowToLog(JSON.parse(JSON.stringify(row))),l);
 assert(!('ejecucion' in T.normLog({id:'v',athleteId:'a',fecha:'2026-01-01',tipo:'roca',minutos:10,rpe:5})),'registros antiguos sin cambios');
 const csv=T.csvLogs([l],[a]).split('\n');assert(/series_hechas,series_planeadas,bloques_encadenados,ejecucion$/.test(csv[0]));assert(/,2,\d+,0,"\{/.test(csv[1]),csv[1]);
 /* bloques */
 const fz=sessions(a,3).find(s=>s.e.k==='fuerza'&&!s.e.test);
 const t2=Object.assign({},t,{k:'fuerza',secs:fz.c.secs,done:{},blocks:{}});const lim=T.trainItems(t2).find(i=>i.x.id==='bloques-limite');
 t2.blocks[lim.k]=[{tries:2,sent:true},{tries:4,left:true,proj:true,nombre:'azul'}];
 const l2=T.trainLog(t2,'L2');assert.strictEqual(l2.ejecucion.bloquesEnc,1);assert(l2.ejecucion.bloquesPlan>=lim.x.series);assert.strictEqual(l2.ejecucion.bloques.length,2);assert.strictEqual(l2.tipo,'fuerza');
 const st=T.trainSteps(t2);assert.strictEqual(st[0].ei,-1);assert(st.length>5);
 console.log('(f) OK registro con minutos reales, RPE, dolor y data.ejecucion (ida y vuelta por la fila)');
}
/* (g) adherencia y hecha/pendiente */
{
 const a=mk({quierePesas:'no',quiereYoga:'no',dias:[0,2,4]});const ws=plan(a,0,5).weeks.slice(1);/* semanas 2-5 */
 const plannedOf=w=>w.days.map((e,d)=>e.k!=='descanso'?fd(new Date(w.mon.getFullYear(),w.mon.getMonth(),w.mon.getDate()+d)):null).filter(Boolean);
 const td=add(START,4*7+2);/* miércoles de la semana 5 */
 const lg=(f,tipo)=>T.normLog({id:f+(tipo||''),athleteId:'a',fecha:f,tipo:tipo||'fuerza',minutos:60,rpe:7});
 const logs=[lg(plannedOf(ws[3])[0]),lg(plannedOf(ws[2])[0]),lg(plannedOf(ws[2])[1]),lg(plannedOf(ws[1])[0]),lg(plannedOf(ws[1])[1],'test'),lg(plannedOf(ws[0])[0])];
 const ad=T.adherence(a,ws,logs,td);
 assert.deepStrictEqual(ad.semana,{hechas:1,plan:3});
 /* 3 semanas pasadas (9) + lunes de esta semana (hecho); el miércoles de hoy aún no cuenta */
 assert.deepStrictEqual(ad.cuatro,{hechas:5,plan:10});
 const done=T.doneDates(a,logs),e=ws[1].days[0],dates=plannedOf(ws[1]);
 assert.strictEqual(T.dayStatus(a,e,dates[0],done,td),'hecha');assert.strictEqual(T.dayStatus(a,ws[1].days[2],dates[1],done,td),'pendiente','un test no cuenta');
 assert.strictEqual(T.dayStatus(mk({omitidas:[dates[1]]}),ws[1].days[2],dates[1],done,td),'omitida');
 assert.strictEqual(T.dayStatus(a,e,td,done,td),'');assert.strictEqual(T.dayStatus(a,{k:'descanso'},dates[0],done,td),'');
 T.setData([a],logs);
 assert(/✓ hecha/.test(T.dayCell(a,ws[1],ws[1].days[0],0,done,td)));
 const p=T.dayCell(a,ws[1],ws[1].days[2],2,done,td);assert(/pendiente/.test(p)&&/data-act="regpast"/.test(p)&&/data-act="omit"/.test(p));
 console.log('(g) OK adherencia semana 1/3 y 4 semanas 5/10; hecha / pendiente / no la hice');
}
/* (h) novedades v3 */
{
 assert.strictEqual(T.VERSION_CAMBIOS,9);
 const p=mk({cambiosVistos:2,nuevoVisto:true});assert.deepStrictEqual(T.pendingNews(p).map(n=>n.v),[3,4,5,6,7,8,9]);
 const h=T.newsHtml(p);assert(/series, repeticiones y descanso/.test(h)&&/data-to="plan"/.test(h)&&!/cronómetros/i.test(h));
 assert.strictEqual(T.newsHtml(mk({cambiosVistos:9})),'');
 console.log('(h) OK perfil con cambiosVistos=2 solo ve la v3');
}
console.log('TEST15 OK');
