const vm=require('vm'),fs=require('fs'),assert=require('assert');assert.deepStrictEqual=(x,y)=>assert.strictEqual(JSON.stringify(x),JSON.stringify(y));
let code=require('./load').code();
const k=code.lastIndexOf('}');
code=code.slice(0,k)+'\nObject.assign(globalThis.T,{pendingNews,VERSION_CAMBIOS,bloqueoLargo,unblockDate,normLog,logToRow,rowToLog,csvLogs,mergeRevision,testHistory,revisionsWithout,testMode,newTimer,setPreset,timerView,timerStart,timerStop,timerReset,clockText,isBlocked,LOGTYPES,tipoName,readLocal,athleteToRow,rowToAthlete,newsHtml,cronoCard,viewRegistro,viewTests,viewPlan,S,setData:(a,l)=>{athletes=a;logs=l;mode="local";}});\n}';
const ctx={document:{addEventListener(){},getElementById(){return null;},activeElement:null},window:{addEventListener(){},scrollTo(){}},location:{hash:''},localStorage:{getItem(){return null;},setItem(){}},navigator:{},crypto:{randomUUID:()=>'x'},console,setTimeout,clearTimeout,setInterval,clearInterval,Date,Math,JSON,Promise};
ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(code,ctx);const T=ctx.T;
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return fd(d);};
const START='2026-01-05';
const base={id:'a',nombre:'T',peso:60,anios:4,boulder:'V5',roca:'5.11a',foco:'boulder',dias:[0,1,2,3,4,5,6],freq:'nunca',inicio:START,hang:'si',quierePesas:'si',pesasAcceso:'gimnasio',quiereYoga:'si',test:10};
const mk=o=>T.normAthlete(Object.assign({},base,o));
const plan=(a,from,n,o)=>T.generatePlan(a,n||16,false,Object.assign({from:from||0,today:D(START)},o||{}));
const W=(a,i)=>plan(a,i,1).weeks[0];
const HARD=['fuerza','resistencia','potres','roca','puesta','corta_fuerza'];
const hard=e=>HARD.includes(e.k)&&!e.m;
const ks=w=>w.days.map(e=>e.k+(e.m?'(m)':'')).join(',');
const blk=(w,d)=>({ini:add(fd(w.mon),d),fin:add(fd(w.mon),d)});

// (a) orden de bloques en cada tipo de sesión
{
 const profiles=[{},{boulder:'V1',roca:'5.9'},{boulder:'V10',roca:'5.13b',foco:'ambos'},{foco:'roca',lesAct:{hombro:'limita',dedos:'leve'},flex:'baja'},{freq:'8',rocaDias:[5,6]},{lesAct:{dedos:'limita'}},{meses:[2,3]},{evento:'2026-03-15',foco:'ambos'},{pesasAcceso:'no',quierePesas:'no',hang:'no',paradas:[{ini:'2026-02-02',fin:'2026-02-15',motivo:'lesion',zona:'codo'}]}];
 const kinds=new Set();let n=0,nt=0;
 profiles.forEach(o=>{const a=mk(o);plan(a,0,30).weeks.forEach(w=>w.days.forEach(e=>{
  if(e.k==='descanso'||e.k==='parada')return;
  const c=T.content(e,w,a,w.lvl.lvl),h=c.secs.map(s=>s.h);kinds.add(e.k);n++;
  assert.strictEqual(h[0],'Seguridad y prevención',e.k+' '+h);assert(c.secs[0].seg&&/chasquido/.test(c.secs[0].l[0]));
  assert.strictEqual(h[1],'Calentamiento',e.k+' '+h);
  if(e.test||e.testOff){assert.strictEqual(h[2],'Test',e.k+' '+h);nt++;}else assert(!h.includes('Test'),h);
  assert(!h.some(x=>/^Prevención|^Restricciones|^Dedos restringidos/.test(x)),'todo va en la primera sección');
  if(e.prehab&&w.inj.prehab.length)assert(c.secs[0].l.some(x=>/Prevención \(prehab/.test(x)));
  if(w.inj.restricted.length)assert(c.secs[0].l.some(x=>/^Restricción · /.test(x)));
  if(!w.inj.restricted.length&&!w.inj.vulnerable.length&&!e.prehab)assert.strictEqual(c.secs[0].l.length,1,'sin lesiones: una línea');
 }));});
 ['fuerza','resistencia','potres','tecnica','aerobica','descarga','roca','pesas','yoga','corta_fuerza','corta_libre','puesta','evento'].forEach(x=>assert(kinds.has(x),'falta '+x));
 console.log('(a) OK sesiones',n,'con sección Test',nt,'tipos',kinds.size);
}
// (b) un test por ciclo, en la semana 1
{
 const chk=(o,label)=>{const a=mk(o),ws=plan(a,0,60).weeks;const tw=[];
  ws.forEach(w=>{const t=w.days.filter(e=>e.test||e.testOff);assert(t.length<=1,label);if(t.length){tw.push(w.i);assert(!w.deload,label+' descarga');assert.strictEqual(w.cw,0,label+' cw '+w.cw+' sem '+w.i);assert.strictEqual(w.revision,true);
    const f=w.days.findIndex(e=>e.k==='fuerza'&&!e.m),ti=w.days.indexOf(t[0]);if(f>=0)assert.strictEqual(ti,f,label+' prefiere fuerza');}});
  for(let i=1;i<tw.length;i++)assert(tw[i]-tw[i-1]>=4,label+' '+tw);
  /* una por cada ciclo entrenado */
  /* (un reinicio tras reentrada conserva el número de ciclo pero vuelve a la semana 1) */
  assert.deepStrictEqual(tw,ws.filter(w=>w.type==='train'&&w.cw===0).map(w=>w.i));
  return{a,ws,tw};};
 chk({},'321');chk({freq:'8'},'dup');chk({freq:'15'},'b2');chk({foco:'roca'},'4321');chk({foco:'ambos'},'551');chk({boulder:'V1',roca:'5.9'},'base');
 assert.deepStrictEqual(chk({},'x').tw.slice(0,3),[0,6,12]);
 // reentrada que reinicia ciclo
 const re=chk({freq:'8',paradas:[{ini:'2026-02-23',fin:'2026-03-18'}]},'reentrada');
 const after=re.ws.find(w=>w.i>9&&w.type==='train');assert.strictEqual(after.cw,0);assert(after.test,'test tras reinicio');
 assert(re.ws.filter(w=>w.type!=='train').every(w=>!w.test));
 // principiante → test de tiempo
 const p=chk({boulder:'V1',roca:'5.9'},'princ'),w0=p.ws[0],e=w0.days.find(x=>x.test);
 assert.strictEqual(T.testMode(w0.lvl.lvl,w0),'tiempo');
 const tx=JSON.stringify(T.content(e,w0,p.a,w0.lvl.lvl).secs);assert(/tiempo máximo colgado/.test(tx)&&/tope 60 s/.test(tx)&&!/suspensión de 10 s en regleta de 20 mm con carga/.test(tx));
 // dedos restringidos → pospuesto
 const r=plan(mk({lesAct:{dedos:'rehab'}}),0,16).weeks;
 assert(r.every(w=>!w.test));assert(r[0].testOff&&r[0].days.some(e=>e.testOff));assert.strictEqual(T.testMode(r[0].lvl.lvl,r[0]),'pospuesto');
 assert(/pospuesto hasta que la zona esté recuperada/.test(JSON.stringify(T.content(r[0].days.find(e=>e.testOff),r[0],mk({lesAct:{dedos:'rehab'}}),'intermedio').secs)));
 // desde una ventana que no empieza en 0 el resultado es el mismo
 const a=mk({});for(let i=0;i<20;i++)assert.deepStrictEqual(plan(a,i,1).weeks[0].days,plan(a,0,24).weeks[i].days);
 console.log('(b) OK un test por ciclo en semana 1, ninguno en descarga, ≥4 sem; reentrada, principiante y pospuesto');
}
// (c) sesión de test: mitad del bloque principal y sin hangboard extra
{
 const a=mk({}),w=W(a,0),e=w.days.find(x=>x.test);assert.strictEqual(e.k,'fuerza');
 const c=T.content(e,w,a,'intermedio'),h=c.secs.map(s=>s.h);
 assert(h.includes('Boulder (la mitad del volumen)'),h);assert(!h.some(x=>/Hangboard|Dinámicos|Dedos y tracción|Piernas/.test(x)),h);
 assert(!/2 suspensiones de 10 s al 60%/.test(JSON.stringify(c.secs)));assert(!/Dedos y tracción|Piernas y potencia/.test(c.name));
 assert(/solo la mitad del volumen/.test(JSON.stringify(c.secs)));
 // semana 1 sin fuerza: la primera sesión de escalada, también a la mitad
 const b=mk({foco:'roca',dias:[0,2]}),wb=W(b,0);const eb=wb.days.find(x=>x.test);assert(eb);
 const cb=T.content(eb,wb,b,'intermedio');assert(cb.secs.some(s=>/\(la mitad del volumen\)/.test(s.h)));assert(!cb.secs.some(s=>/Hangboard/.test(s.h)));
 console.log('(c) OK test: bloque principal a la mitad, sin hangboard ni complementos');
}
// (d) reprogramación
{
 const a0=mk({dias:[0,1,2,3,4,5,6],quierePesas:'no',quiereYoga:'no'});
 const w=W(a0,1);/* semana 2 del 3-2-1: Fuerza, Fuerza, Técnica */
 const fi=w.days.findIndex(e=>e.k==='fuerza');
 const a=mk(Object.assign({},a0,{bloqueos:[blk(w,fi)]})),x=W(a,1);
 assert.strictEqual(x.days[fi].k,'descanso');assert(x.days[fi].bloq);
 assert.strictEqual(x.days.filter(e=>e.k==='fuerza').length,2,ks(x));
 const mv=x.days.findIndex(e=>e.movedFrom===fi);assert(mv>fi,ks(w)+' -> '+ks(x));
 x.days.forEach((e,d)=>{if(hard(e)&&d<6)assert(!hard(x.days[d+1]),'dos duros seguidos '+ks(x));});
 assert(x.notes.some(n=>/Sesión «Fuerza máxima» movida al/.test(n)),x.notes);
 // el primer día válido: ninguno anterior a mv lo era
 for(let d=fi+1;d<mv;d++){assert(x.days[d].k!=='descanso'||hard(x.days[d-1]||{})||hard(x.days[d+1]||{}),'había un día antes: '+d+' '+ks(x));}
 console.log('(d1) OK',ks(w),'→',ks(x));
 // víspera de roca: no se usa
 {const r0=mk({freq:'8',dias:[0,1,2,3,4],quierePesas:'no',quiereYoga:'no'}),wr=W(r0,1);const f=wr.days.findIndex(e=>e.k==='fuerza');
  const r=mk(Object.assign({},r0,{bloqueos:[blk(wr,f)]})),y=W(r,1);assert.notStrictEqual(y.days[4].k,'fuerza','víspera '+ks(y));
  assert(y.days[4].k==='descanso');console.log('(d2) OK víspera de roca libre:',ks(wr),'→',ks(y));}
 // sin hueco: reemplaza a la de menor prioridad
 {const c0=mk({dias:[0,2,4],quierePesas:'no',quiereYoga:'no'}),wc=W(c0,1);assert.strictEqual(wc.days.filter(e=>e.k!=='descanso').length,3);
  const f=wc.days.findIndex(e=>e.k==='fuerza'),lo=wc.days.findIndex(e=>e.k==='tecnica');assert(lo>f,ks(wc));
  const y=W(mk(Object.assign({},c0,{bloqueos:[blk(wc,f)]})),1);
  assert.strictEqual(y.days.filter(e=>e.k==='fuerza').length,2,ks(y));assert.strictEqual(y.days.filter(e=>e.k==='tecnica').length,0,ks(y));
  assert(y.notes.some(n=>/en lugar de «Técnica y volumen»/.test(n)),y.notes);assert(y.notes.some(n=>/«Técnica y volumen» se pierde/.test(n)));
  console.log('(d3) OK reemplazo:',ks(wc),'→',ks(y));
  // no es la prioritaria y no cabe: se cae con nota
  const z=W(mk(Object.assign({},c0,{bloqueos:[blk(wc,lo)]})),1);assert.strictEqual(z.days.filter(e=>e.k==='tecnica').length,0);
  assert(z.notes.includes('Sesión «Técnica y volumen» se pierde esta semana; no la recuperes amontonando.'),z.notes);assert.strictEqual(z.days.filter(e=>e.k==='fuerza').length,2);
  console.log('(d4) OK se cae con nota:',ks(z));}
 // el test se mueve con el bloqueo
 {const w0=W(a0,0),t=w0.days.findIndex(e=>e.test);const y=W(mk(Object.assign({},a0,{bloqueos:[blk(w0,t)]})),0);
  const t2=y.days.findIndex(e=>e.test);assert(t2>t,ks(y));assert.strictEqual(y.days.filter(e=>e.test).length,1);assert(y.notes.some(n=>/El test pasa al/.test(n)),y.notes);
  console.log('(d5) OK test',t,'→',t2);
  // bloquear el resto de la semana: el test pasa a la siguiente
  const all=mk(Object.assign({},a0,{bloqueos:[{ini:add(START,0),fin:add(START,5)},{ini:add(START,6),fin:add(START,6)}]}));const ws=plan(all,0,3).weeks;
  assert(!ws[0].test&&ws[1].test,'test a la semana siguiente');assert(ws[0].notes.some(n=>/pasa a la semana siguiente/.test(n)));
  assert.deepStrictEqual(plan(all,1,1).weeks[0].days,ws[1].days);console.log('(d6) OK test aplazado a la semana 2');}
 // roca del patrón se quita; planificada avisa
 {const r0=mk({freq:'8',rocaDias:[5,6]}),y=W(mk(Object.assign({},r0,{bloqueos:[blk(W(r0,1),5)]})),1);
  assert.strictEqual(y.days[5].k,'descanso');assert.strictEqual(y.days[6].k,'roca');assert.strictEqual(y.days[6].total,1);assert(y.notes.some(n=>/roca del sábado se quita/.test(n)),y.notes);
  const s0=mk({salidas:[{ini:add(START,12),fin:add(START,12),lugar:'X',obj:'proyecto'}]}),z=W(mk(Object.assign({},s0,{bloqueos:[blk(W(s0,1),5)]})),1);
  assert.strictEqual(z.days[5].k,'roca');assert(z.warns.some(n=>/salida planificada/.test(n)),z.warns);console.log('(d7) OK roca de patrón / planificada');}
 // pesas y movilidad: a un día libre o se caen
 {const p0=mk({dias:[0,2,4]}),wp=W(p0,1),pi=wp.days.findIndex(e=>e.k==='pesas');const y=W(mk(Object.assign({},p0,{bloqueos:[blk(wp,pi)]})),1);
  const moved=y.days.findIndex(e=>e.k==='pesas');assert(moved>pi||y.notes.some(n=>/«Pesas» se pierde/.test(n)),ks(y));
  if(moved>=0&&moved<6)assert(y.days[moved+1].k!=='fuerza');console.log('(d8) OK pesas:',ks(wp),'→',ks(y));}
 // «Mover a…» manual: aplica y advierte
 {const e=w.days[fi],sem=fd(w.mon);
  const second=w.days.findIndex((x,d)=>d>fi&&x.k==='fuerza');
  const free=w.days.findIndex((x,d)=>x.k==='descanso'&&Math.abs(d-second)===1);assert(free>=0,ks(w));
  const y=W(mk(Object.assign({},a0,{movimientos:[{sem:sem,o:fi,k:'fuerza',a:add(sem,free)}]})),1);
  assert.strictEqual(y.days[free].k,'fuerza');assert.strictEqual(y.days[free].o,fi);assert(y.days[free].manual);assert.strictEqual(y.days[fi].k,'descanso');
  assert(y.warns.some(n=>/Cambio manual.*dos sesiones duras seguidas/.test(n)),y.warns);
  // intercambio con otra sesión
  const ti=w.days.findIndex(x=>x.k==='tecnica');
  const z=W(mk(Object.assign({},a0,{movimientos:[{sem:sem,o:fi,k:'fuerza',a:add(sem,ti)}]})),1);assert.strictEqual(z.days[ti].k,'fuerza');assert.strictEqual(z.days[fi].k,'tecnica');
  // fuera de los días disponibles
  const n0=mk({dias:[0,2,4]}),wn=W(n0,1),nf=wn.days.findIndex(x=>x.k==='fuerza');
  const q=W(mk(Object.assign({},n0,{movimientos:[{sem:fd(wn.mon),o:nf,k:'fuerza',a:add(fd(wn.mon),6)}]})),1);assert.strictEqual(q.days[6].k,'fuerza');assert(q.warns.some(n=>/no es uno de tus días disponibles/.test(n)));
  // mover a sabiendas a un día bloqueado: se queda, con aviso; bloquear después lo vuelve a reprogramar
  const bd=mk(Object.assign({},a0,{bloqueos:[blk(w,free)],movimientos:[{sem:sem,o:fi,k:'fuerza',a:add(sem,free),f:true}]}));const u=W(bd,1);assert.strictEqual(u.days[free].k,'fuerza');assert(u.warns.some(n=>/no disponible/.test(n)));
  const v=W(mk(Object.assign({},a0,{bloqueos:[blk(w,free)],movimientos:[{sem:sem,o:fi,k:'fuerza',a:add(sem,free),f:false}]})),1);assert.notStrictEqual(v.days[free].k,'fuerza');
  console.log('(d9) OK mover manual y avisos');}
 // deshacer: con las listas anteriores el plan vuelve a ser idéntico; quitar un día de un rango
 {assert.deepStrictEqual(W(mk(Object.assign({},a,{bloqueos:a0.bloqueos,movimientos:a0.movimientos})),1).days,w.days);
  assert.deepStrictEqual(T.unblockDate([{ini:'2026-02-02',fin:'2026-02-05',motivo:'m'}],'2026-02-03'),[{ini:'2026-02-02',fin:'2026-02-02',motivo:'m'},{ini:'2026-02-04',fin:'2026-02-05',motivo:'m'}]);
  console.log('(d10) OK deshacer / quitar bloqueo');}
 // invariante: nunca queda una sesión en un día bloqueado ni aumenta el número de sesiones
 {let n=0;for(const o of [{},{freq:'8'},{freq:'15',foco:'ambos'},{foco:'roca',dias:[0,2,4]},{boulder:'V1',roca:'5.9'},{meses:[1]}])for(let m=1;m<64;m+=3){
   const a1=mk(o),w1=W(a1,2);const bl=[0,1,2,3,4,5].filter(d=>m&(1<<d)).map(d=>blk(w1,d));const y=W(mk(Object.assign({},o,{bloqueos:bl})),2);n++;
   bl.forEach(b=>{const d=Math.round((D(b.ini)-w1.mon)/864e5);assert(['descanso','parada'].includes(y.days[d].k),ks(w1)+' '+m+' '+ks(y));});
   const c=ws=>ws.days.filter(e=>!['descanso','parada'].includes(e.k)).length;assert(c(y)<=c(w1));
  }console.log('(d11) OK combinaciones',n);}
}
// (e) rangos ≥7 días → Parada
{
 assert(!T.bloqueoLargo({ini:'2026-02-02',fin:'2026-02-07'}));assert(T.bloqueoLargo({ini:'2026-02-02',fin:'2026-02-08'}));assert(!T.bloqueoLargo({ini:'',fin:''}));
 assert.strictEqual(mk({bloqueos:[{ini:'2026-02-02'}]}).bloqueos[0].fin,'2026-02-02');
 assert.strictEqual(mk({bloqueos:[{ini:'2026-02-02',fin:'2026-03-02'}]}).bloqueos[0].fin,'2026-02-07');
 assert(/bloqueoLargo\(x\)\)add\(0,[^;]*Parada/.test(code));assert(/Pasar a Paradas/.test(code));
 console.log('(e) OK 7 días o más se sugiere como Parada');
}
// (f) novedades
{
 const old={id:'o',nombre:'V',peso:60};
 assert.deepStrictEqual(T.pendingNews(T.normAthlete(Object.assign({},old,{nuevoVisto:true}))).map(n=>n.v),[2,3,4,5,6,7,8,9]);
 assert.deepStrictEqual(T.pendingNews(T.normAthlete(old)).map(n=>n.v),[1,2,3,4,5,6,7,8,9]);
 assert.strictEqual(T.pendingNews(T.normAthlete(Object.assign({},old,{cambiosVistos:T.VERSION_CAMBIOS}))).length,0);
 assert(/cambiosVistos:prevA\?Math\.max\(prevA\.cambiosVistos,1\):VERSION_CAMBIOS/.test(code));
 const h=T.newsHtml(T.normAthlete(old));assert(/data-to="perfil"/.test(h)&&/data-to="tests"/.test(h)&&/data-to="crono"/.test(h)&&/Entendido/.test(h));
 const seen=T.normAthlete(Object.assign({},T.normAthlete(old),{cambiosVistos:9,nuevoVisto:true}));
 assert.strictEqual(T.newsHtml(T.rowToAthlete(T.athleteToRow(seen))),'');
 console.log('(f) OK novedades por versión');
}
// (g) cronómetros
{
 const at=(t,s)=>{const v=T.timerView(t,1000+s*1000);return v.phase+':'+v.rep;};
 let t=T.newTimer(1,'p753');T.timerStart(t,1000);
 assert.strictEqual(at(t,0),'pre:1');assert.strictEqual(at(t,2.9),'pre:1');assert.strictEqual(at(t,3),'work:1');assert.strictEqual(at(t,9.99),'work:1');assert.strictEqual(at(t,10),'rest:1');assert.strictEqual(at(t,62.9),'rest:1');assert.strictEqual(at(t,63),'work:2');assert.strictEqual(at(t,70),'rest:2');assert.strictEqual(at(t,123),'work:3');assert.strictEqual(at(t,130),'done:3');
 t=T.newTimer(2,'x44');T.timerStart(t,1000);
 [[0,'work:1'],[239.9,'work:1'],[240,'rest:1'],[479.9,'rest:1'],[480,'work:2'],[720,'rest:2'],[960,'work:3'],[1440,'work:4'],[1679.9,'work:4'],[1680,'done:4']].forEach(x=>assert.strictEqual(at(t,x[0]),x[1],x));
 // pausa y congelado de la pestaña: solo marcas de tiempo
 t=T.newTimer(3,'up');T.timerStart(t,0);T.timerStop(t,5000);assert.strictEqual(T.timerView(t,999999).value,5);T.timerStart(t,100000);assert.strictEqual(T.timerView(t,107300).value,12.3);assert.strictEqual(T.clockText(t,T.timerView(t,107300)),'0:12,3');
 t=T.newTimer(4,'hang60');T.timerStart(t,0);assert.strictEqual(T.timerView(t,200000).phase,'done');assert.strictEqual(T.timerView(t,200000).value,60);
 t=T.newTimer(5,'rest3');T.timerStart(t,0);assert.strictEqual(T.clockText(t,T.timerView(t,1500)),'2:59');assert.strictEqual(T.timerView(t,180000).phase,'done');
 // 4 independientes
 const l=['abr','rep73','test10','up'].map((p,i)=>T.newTimer(i+1,p));l.forEach((x,i)=>T.timerStart(x,i*1000));T.timerStop(l[1],6000);
 const vs=l.map(x=>T.timerView(x,20000));
 assert.strictEqual(vs[0].phase,'rest');assert.strictEqual(vs[0].rep,1);
 const v0=T.timerView(l[0],14000),v0b=T.timerView(l[0],13000-1);assert.strictEqual(v0.phase,'rest');
 assert.strictEqual(T.timerView(l[1],60000).ms,T.timerView(l[1],6000).ms);assert.strictEqual(vs[2].phase,'done');assert.strictEqual(vs[3].value,17);
 T.timerReset(l[3]);assert.strictEqual(T.timerView(l[3],30000).value,0);assert(l[0].running);
 assert(/data-act="crstart"/.test(T.cronoCard(l[0],false)));
 console.log('(g) OK 7/53 y 4x4 cambian de fase a tiempo; 4 independientes; pausa correcta');
}
// (h) registro sin tests; los antiguos en el historial
{
 assert(!T.LOGTYPES.some(x=>x[0]==='test'));assert.strictEqual(T.tipoName('test'),'Test de dedos');
 const a=mk({test:null,revisiones:[{fecha:'2026-03-09',kg:14}]});
 const old=T.normLog({id:'l1',athleteId:'a',fecha:'2026-02-09',tipo:'test',minutos:30,rpe:8,kg:12});
 T.setData([a],[old]);T.S.sel='a';
 const reg=T.viewRegistro();assert(!/value="test"/.test(reg)&&!/r-kg/.test(reg)&&!/Ratio/.test(reg),'registro sin test');assert(!/RPE 8 · carga 240/.test(reg));
 const h=T.testHistory(a,[old]);assert.deepStrictEqual(h.map(x=>x.fecha+':'+x.kg),['2026-03-09:14','2026-02-09:12','2026-01-05:null'.replace('2026-01-05:null','')].filter(Boolean));
 const v=T.viewTests();assert(/Historial y evolución/.test(v)&&/2026-02-09/.test(v)&&/\+12,0 kg · ratio 1,20/.test(v)&&/ratio 1,23/.test(v)&&/\+2,0 kg vs\. anterior/.test(v),v.slice(v.indexOf('Historial'),v.indexOf('Historial')+600));
 assert(/Paso a paso/.test(v)&&/8\. Para\./.test(v)&&/Máximo 5 intentos/.test(v));
 // registro nuevo de tiempo: viaja en data y vuelve igual
 const l=T.normLog({id:'l2',athleteId:'a',fecha:'2026-04-01',tipo:'test_completo',minutos:0,rpe:1,seg:42.5,apoyo:true,tests:{hang20:42.5,apoyo:'si'}});
 const back=T.rowToLog(T.logToRow(l));assert.strictEqual(back.seg,42.5);assert.strictEqual(back.apoyo,true);assert.strictEqual(back.tests.hang20,42.5);
 assert.strictEqual(T.logToRow(l).test_kg,null);
 const csv=T.csvLogs([l,old],[a]).split('\n');assert(/,nota,tiempo_s,con_apoyo,tests_completos,series_hechas,series_planeadas,bloques_encadenados,ejecucion$/.test(csv[0]));assert(/42\.5,true,hang20=42\.5/.test(csv[1]),csv[1]);
 // unión con la revisión y borrado
 let rv=T.mergeRevision(a.revisiones,{fecha:'2026-03-09',kg:null,boulder:'No sé',roca:'No sé',dominadas:null,flex:'',recuperadas:[],tests:{hang20:30}});
 assert.strictEqual(rv.length,1);assert.strictEqual(rv[0].kg,14);assert.strictEqual(rv[0].tests.hang20,30);
 rv=T.revisionsWithout(mk({revisiones:[{fecha:'2026-02-09',kg:12}]}).revisiones,old);assert.strictEqual(rv.length,0);
 // el kg del test de la semana 1 alimenta las cargas de ese ciclo
 assert.strictEqual(plan(mk({}),1,1,{tests:[{fecha:'2026-01-06',kg:15}]}).weeks[0].ea.test,15);
 console.log('(h) OK registro solo sesiones; historial con ratio');
}
// compatibilidad
{const a=T.normAthlete({id:'z',nombre:'Z'});assert.deepStrictEqual([a.bloqueos,a.movimientos,a.cambiosVistos],[[],[],0]);assert.deepStrictEqual(T.normAthlete(JSON.parse(JSON.stringify(a))),a);console.log('compat OK');}
console.log('TEST14 OK');
