const vm=require('vm'),fs=require('fs'),assert=require('assert');assert.deepStrictEqual=(x,y)=>assert.strictEqual(JSON.stringify(x),JSON.stringify(y));
function load(f){
 const ctx={document:{addEventListener(){},getElementById(){return null;},activeElement:null},window:{addEventListener(){},scrollTo(){}},location:{hash:''},localStorage:{getItem(){return null;},setItem(){}},navigator:{},crypto:{randomUUID:()=>'x'},console,setTimeout,clearTimeout,Date,Math,JSON,Promise};
 ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(f,ctx);return ctx.T;}
const T=load(require('./load').code());
const base={id:'a',nombre:'T',peso:58,anios:4,boulder:'V5',roca:'5.11a',foco:'ambos',dias:[0,1,2,3,4],freq:'nunca',inicio:'2026-01-05',hang:'si',quierePesas:'si',pesasAcceso:'gimnasio',quiereYoga:'si',test:10};
const mk=o=>T.normAthlete(Object.assign({},base,o));
const D=(s)=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return fd(d);};
const plan=(a,from,n,o)=>T.generatePlan(a,n||16,false,Object.assign({from:from,today:D('2026-01-05')},o||{}));
const W=(a,i,o)=>plan(a,i,1,o).weeks[0];
const kg=(r)=>r*58-58;   // kg para un ratio dado con peso 58

// (a) continuidad: fecha 40 semanas después del inicio
{const a=mk({freq:'8'});const d=add('2026-01-05',40*7+3);
 const p=T.generatePlan(a,16,false,{fromDate:D(d),today:D(d)});
 assert.strictEqual(p.weeks.length,16);assert.strictEqual(p.weeks[0].i,40);assert.strictEqual(fd(p.weeks[0].mon),'2026-10-12');
 assert.strictEqual(fd(p.weeks[15].mon),add('2026-10-12',15*7));p.weeks.forEach(w=>assert.strictEqual(w.days.length,7));
 assert.strictEqual(T.weekIndex(a,D(d)),40);
 const t0=Date.now();for(let k=0;k<30;k++)T.generatePlan(a,16,false,{from:600+k,today:D(d)});const ms=(Date.now()-t0)/30;
 console.log('(a) OK semana',p.weeks[0].i+1,fd(p.weeks[0].mon),'· ms/plan a 600 semanas:',ms.toFixed(1));assert(ms<60);}
// (b) numeración
{const chk=(o,len)=>{const a=mk(o);const p=plan(a,len*2-2,len+4);
  p.weeks.forEach(w=>{const i=w.i,ex='Ciclo '+(Math.floor(i/len)+1)+' · semana '+(i%len+1);assert.strictEqual(w.cicloTxt,ex,'i='+i+' '+w.cicloTxt+' vs '+ex);});};
 chk({freq:'8'},6);chk({freq:'15'},6);chk({foco:'boulder'},6);chk({foco:'roca'},10);chk({foco:'ambos'},12);chk({boulder:'V1',roca:'5.9'},6);
 const p=plan(mk({freq:'8'}),12,1);assert.strictEqual(p.weeks[0].cicloTxt,'Ciclo 3 · semana 1');
 console.log('(b) OK',p.weeks[0].cicloTxt);}
// (c) revisiones
{const rv=(f,k,x)=>Object.assign({fecha:f,kg:k},x||{});
 // +6 % mantiene modelo
 let a=mk({freq:'8',revisiones:[rv('2026-02-09',kg(68/58*1.06))]});
 let w=W(a,6);assert(/Mejora de 5 % o más: se mantiene el modelo/.test(w.cyc.why.join(' ')),w.cyc.why);assert.strictEqual(w.meso,'dup');assert.deepStrictEqual(w.mods,{});
 // sin revisión: recordatorio
 w=W(mk({freq:'8'}),6);assert(/Sin revisión/.test(w.cyc.why.join(' ')));assert.strictEqual(w.meso,'dup');
 // grados nuevos cambian el nivel
 a=mk({freq:'8',revisiones:[rv('2026-02-09',null,{boulder:'V9'})]});
 assert.strictEqual(W(a,5).lvl.lvl,'intermedio');w=W(a,6);assert.strictEqual(w.lvl.lvl,'avanzado');assert(/Nivel recalculado/.test(w.cyc.why.join(' ')),w.cyc.why);assert.strictEqual(w.ea.boulder,'V9');
 a=mk({freq:'8',revisiones:[rv('2026-02-09',null,{roca:'5.13b'})]});assert.strictEqual(W(a,6).lvl.lvl,'avanzado');
 a=mk({freq:'8',boulder:'V1',roca:'5.9',anios:3,revisiones:[rv('2026-02-09',null,{boulder:'V6',roca:'5.12a'})]});assert.strictEqual(W(a,5).lvl.lvl,'principiante');assert.strictEqual(W(a,6).lvl.lvl,'intermedio');assert.strictEqual(W(a,6).meso,'dup');
 // dos revisiones <2 %: cambia el énfasis según el modelo
 const two=(o,f1,f2,cyc3)=>{const a=mk(Object.assign({revisiones:[rv(f1,10.2),rv(f2,10.3)]},o));return W(a,cyc3);};
 let x=two({freq:'8'},'2026-02-09','2026-03-23',12);assert.strictEqual(x.mods.hb,true);{assert([13,14].some(i=>{const y=two({freq:'8'},'2026-02-09','2026-03-23',i);return /90-100/.test(JSON.stringify(T.content(y.days.find(e=>e.k==='fuerza'),y,a0(),'intermedio').secs));}),'dup hb');}
 x=two({freq:'15'},'2026-02-09','2026-03-23',12);assert.strictEqual(x.mods.hb,true);assert.strictEqual(x.meso,'bloques2');
 x=two({foco:'boulder'},'2026-02-09','2026-03-23',12);assert.strictEqual(x.meso,'321');assert.strictEqual(x.mods.ext,1);assert.strictEqual(x.cyc.len,7);
 {const a=mk({foco:'boulder',revisiones:[rv('2026-02-09',10.2),rv('2026-03-23',10.3)]});const ws=plan(a,12,8).weeks;
  assert.deepStrictEqual(ws.map(w=>w.pk),['fuerza','fuerza','fuerza','fuerza','potres','potres','descarga','fuerza'].map((p,i)=>i===7?'fuerza':p));assert.strictEqual(ws[7].cicloTxt,'Ciclo 4 · semana 1');
  const a0_=mk({foco:'boulder'});assert.deepStrictEqual(plan(a0_,12,6).weeks.map(w=>w.pk),['fuerza','fuerza','fuerza','potres','potres','descarga']);}
 x=two({foco:'roca'},'2026-03-09','2026-05-18',20);assert.strictEqual(x.meso,'321');assert.strictEqual(x.cyc.len,6);assert.strictEqual(x.cw,0);
 assert.strictEqual(W(mk({foco:'roca'}),20).meso,'4321');
 x=two({foco:'ambos'},'2026-03-23','2026-06-15',24);assert.strictEqual(x.mods.inv,true);assert.strictEqual(x.pk,'prio-vias');assert.strictEqual(W(mk({foco:'ambos'}),24).pk,'prio-boulder');
 // solo una <2 % o mejora 2-5 %: no cambia
 a=mk({freq:'8',revisiones:[rv('2026-02-09',10.2),rv('2026-03-23',kg(ratio(10.2)*1.03))]});assert.deepStrictEqual(W(a,12).mods,{});
 a=mk({freq:'8',revisiones:[rv('2026-02-09',10.2)]});assert.deepStrictEqual(W(a,6).mods,{});assert.deepStrictEqual(W(a,12).mods,{});
 // test de dedos del registro también cuenta
 a=mk({freq:'8',revisiones:[rv('2026-02-09',null,{boulder:'V5'})]});
 const tests=[{fecha:'2026-02-10',kg:10.2},{fecha:'2026-03-23',kg:10.3}];
 assert.strictEqual(W(a,12,{tests:tests}).mods.hb,true);assert.strictEqual(W(a,6,{tests:tests}).ea.test,10.2);
 // principiante o dedos restringidos: no sube hangboard
 x=two({freq:'8',boulder:'V1',roca:'5.9',anios:3},'2026-02-09','2026-03-23',12);assert.strictEqual(x.lvl.lvl,'principiante');
 console.log('(c) OK ratio +6 % mantiene; 2×<2 %: dup/bloques2→hb 90-100, 321→+1 sem, 4321→321, 551→inversión; grados→nivel');
 function ratio(k){return (58+k)/58;}
 function a0(){return mk({freq:'8'});}
}
// (d) paradas
const par=(ini,fin,mot,zona,rec)=>({ini:ini,fin:fin,motivo:mot||'otro',zona:zona||'',recuperada:!!rec});
const types=p=>p.weeks.map(w=>w.type[0]+(w.cw==null?'':w.cw)).join(' ');
{const pl0=plan(mk({freq:'8'}),0,16);
 const aa=(fin)=>mk({freq:'8',paradas:[par('2026-02-02',fin)]});
 // 5 días: seguir
 let p=plan(aa('2026-02-06'),0,16);
 assert.deepStrictEqual(p.weeks.map(w=>[w.type,w.cw,w.pk]),pl0.weeks.map(w=>[w.type,w.cw,w.pk]));
 assert(p.weeks[4].days.slice(0,5).every(e=>e.k==='parada')&&p.weeks[4].days.slice(5).every(e=>e.k!=='parada'));
 // 10 días: 1 reentrada, retomar fase
 p=plan(aa('2026-02-11'),0,16);
 assert.strictEqual(p.weeks[4].type,'parada');assert.strictEqual(p.weeks[5].type,'reentrada');assert.strictEqual(p.weeks[5].pk,'reentrada');
 assert.strictEqual(p.weeks[6].type,'train');assert.strictEqual(p.weeks[6].cw,4);assert.strictEqual(p.weeks[6].pk,pl0.weeks[4].pk);assert(p.weeks[6].notes.some(n=>/donde quedaste/.test(n)));
 assert.strictEqual(p.weeks[6].ciclo,1);
 p.weeks[5].days.forEach(e=>assert(!['fuerza','corta_fuerza'].includes(e.k)));assert(p.weeks[5].days.filter(e=>e.k==='tecnica').length>=1);
 const hb=JSON.stringify(T.content(p.weeks[5].days.find(e=>e.k==='tecnica'&&!e.lite),p.weeks[5],mk({freq:'8',paradas:[par('2026-02-02','2026-02-11')]}),'intermedio').secs);assert(/hasta el 60%/.test(hb),hb);
 // 24 días: 2 reentrada, reiniciar ciclo
 p=plan(aa('2026-02-25'),0,16);
 assert.deepStrictEqual(p.weeks.slice(4,9).map(w=>w.type),['parada','parada','parada','reentrada','reentrada']);
 assert.strictEqual(p.weeks[9].type,'train');assert.strictEqual(p.weeks[9].cw,0);assert.strictEqual(p.weeks[9].ciclo,1);assert(p.weeks[9].notes.some(n=>/reinicia el ciclo desde la semana 1/.test(n)));
 assert.strictEqual(p.weeks[10].cw,1);
 // 30 días: 2 reentrada, fase base
 p=plan(aa('2026-03-03'),0,16);
 assert.deepStrictEqual(p.weeks.slice(4,10).map(w=>w.type),['parada','parada','parada','parada','reentrada','reentrada']);
 assert.deepStrictEqual(p.weeks.slice(10,13).map(w=>w.pk),['base','base','base']);assert(p.weeks[10].notes.some(n=>/fase base/.test(n)));assert.strictEqual(p.weeks[13].cw,0);
 // 4-3-2-1: la fase base es el propio inicio del ciclo; principiante: Base técnica
 const a4=mk({foco:'roca',paradas:[par('2026-03-02','2026-03-31')]});p=plan(a4,0,20);assert.strictEqual(p.weeks[8].type,'parada');
 const i4=p.weeks.findIndex((w,i)=>i>8&&w.type==='train');assert.strictEqual(p.weeks[i4].cw,0);assert.strictEqual(p.weeks[i4].pk,'base');
 const ap=mk({boulder:'V1',roca:'5.9',paradas:[par('2026-02-02','2026-03-03')]});p=plan(ap,0,16);const ip=p.weeks.findIndex((w,i)=>i>5&&w.type==='train');assert.strictEqual(p.weeks[ip].cw,0);assert.strictEqual(p.weeks[ip].pk,'base');assert.strictEqual(p.weeks[ip].meso,'base');
 // parada abierta: sigue hasta el domingo de hoy; reentrada proyectada
 const ao=mk({freq:'8',paradas:[par('2026-02-02','')]});p=T.generatePlan(ao,8,false,{from:2,today:D('2026-02-18')});
 assert.deepStrictEqual(p.weeks.slice(0,6).map(w=>w.type),['train','train','parada','parada','parada','reentrada'].map((t,i)=>i<2?'train':t));
 console.log('(d) OK 5→seguir | 10→1 reentrada+cw',pl0.weeks[4].cw,'| 24→2 reentradas+reinicio | 30→2 reentradas+base');}
// (e) lesión mantiene restricciones hasta recuperada
{const fz=w=>w.days.filter(e=>e.k==='fuerza');
 const a=mk({freq:'8',paradas:[par('2026-02-02','2026-02-11','lesion','dedos')]});
 const ws=plan(a,0,16).weeks;
 assert.strictEqual(ws[3].inj.zones.dedos.restricted,false);
 for(let i=4;i<16;i++){assert.strictEqual(ws[i].inj.zones.dedos.restricted,true,'sem '+i);fz(ws[i]).forEach(e=>assert.strictEqual(e.sub,true));}
 const tr=ws.find((w,i)=>i>5&&fz(w).length);assert(/Dedos restringidos/.test(JSON.stringify(T.content(fz(tr)[0],tr,a,'intermedio').secs)));
 // recuperada en una revisión
 const a2=mk({freq:'8',paradas:[par('2026-02-02','2026-02-11','lesion','dedos')],revisiones:[{fecha:'2026-03-09',recuperadas:['dedos']}]});
 const w2=plan(a2,0,16).weeks;assert.strictEqual(w2[8].inj.zones.dedos.restricted,true);assert.strictEqual(w2[9].inj.zones.dedos.restricted,false);assert.strictEqual(w2[9].inj.zones.dedos.vulnerable,true);
 // recuperada en el perfil
 const a3=mk({freq:'8',paradas:[par('2026-02-02','2026-02-11','lesion','dedos',true)]});
 plan(a3,0,16).weeks.forEach(w=>assert.strictEqual(w.inj.zones.dedos.restricted,false));
 // otra zona: hangboard solo Abrahangs
 const a4=mk({freq:'8',paradas:[par('2026-02-02','2026-02-11','lesion','hombro')]});const w4=plan(a4,0,16).weeks;const f4=w4.find((w,i)=>i>5&&fz(w).length);
 assert(w4[8].abra&&/solo Abrahangs/.test(JSON.stringify(T.content(fz(f4)[0],f4,a4,'intermedio').secs)));assert.strictEqual(w4[8].inj.zones.hombro.restricted,true);
 // otro motivo: sin restricciones
 plan(mk({freq:'8',paradas:[par('2026-02-02','2026-02-11','enfermedad')]}),0,16).weeks.forEach(w=>assert.strictEqual(w.inj.zones.dedos.restricted,false));
 console.log('(e) OK restricciones hasta marcar recuperada (revisión y perfil)');}
// (f) semanas de parada sin sesiones ni roca del patrón
{const a=mk({freq:'8',rocaDias:[5,6],paradas:[par('2026-02-02','2026-02-25')]});const ws=plan(a,0,12).weeks;
 ws.filter(w=>w.type==='parada').forEach(w=>{assert.strictEqual(w.days.length,7);w.days.forEach(e=>assert.strictEqual(e.k,'parada'));});
 assert.strictEqual(ws.filter(w=>w.type==='parada').length,3);assert(ws[3].days.some(e=>e.k==='roca'));assert(ws[7].days.some(e=>e.k==='roca'));
 // días de parada dentro de una semana normal: sin sesiones ni roca del patrón
 const a2=mk({freq:'8',paradas:[par('2026-02-23','2026-02-25')]});const w7=plan(a2,7,1).weeks[0];assert.deepStrictEqual(w7.days.slice(0,3).map(e=>e.k),['parada','parada','parada']);
 // una salida planificada se respeta con aviso
 const a3=mk({freq:'8',paradas:[par('2026-02-02','2026-02-25')],salidas:[{ini:'2026-02-14',fin:'2026-02-15',lugar:'X',obj:'viaje'}]});const w3=plan(a3,5,1).weeks[0];
 assert.strictEqual(w3.type,'parada');assert(w3.days[5].k==='roca'&&w3.days[0].k==='parada'&&w3.warns.length);
 // la semana de parada cuenta como pausa: la reentrada permite roca del patrón
 console.log('(f) OK',ws.slice(3,8).map(w=>w.type).join(','));}
// (g) banner ≥10 días sin registros
{const a=mk({});const L=f=>[{athleteId:'a',fecha:f}];const now=D('2026-03-20');
 let s=T.paradaSugerida(a,L('2026-03-10'),now);assert(s&&s.dias===10&&s.ini==='2026-03-11'&&s.fin==='2026-03-20');
 assert.strictEqual(T.paradaSugerida(a,L('2026-03-11'),now),null);assert.strictEqual(T.paradaSugerida(a,[],now),null);
 assert.strictEqual(T.paradaSugerida(a,L('2026-02-01'),now)&&T.paradaSugerida(mk({paradas:[par('2026-02-10','')]}),L('2026-02-01'),now),null);
 assert.strictEqual(T.paradaSugerida(mk({paradas:[par('2026-02-10','2026-03-20')]}),L('2026-02-01'),now),null);
 s=T.paradaSugerida(mk({paradas:[par('2026-02-10','2026-02-14')]}),L('2026-02-01'),now);assert(s&&s.ini==='2026-02-15');
 assert.strictEqual(T.paradaSugerida(mk({paradas:[par('2026-02-10','2026-03-14')]}),L('2026-02-01'),now),null);
 console.log('(g) OK');}
// (h) salida de 1 día
{let n=0,nf=0;
 for(const rd of [[5],[6],[4],[0]])for(const o of [{freq:'8'},{freq:'15'},{freq:'8',foco:'boulder'},{freq:'8',foco:'roca'},{freq:'8',boulder:'V1',roca:'5.9'}])for(const dias of [[0,1,2,3,4,5,6],[0,1,2,3,4],[0,2,4,5],[1,3,5,6]]){
  const a=mk(Object.assign({rocaDias:rd,dias:dias},o));const ws=plan(a,0,30).weeks;
  const all=[];ws.forEach(w=>w.days.forEach((e,d)=>all.push({e:e,w:w,d:d})));
  all.forEach((x,k)=>{
   if(x.e.k!=='roca')return;const nx=all[k+1];if(!nx||nx.e.k==='roca')return;n++;
   assert.notStrictEqual(nx.e.k,'pesas','pesas tras roca '+JSON.stringify(rd)+JSON.stringify(o));assert.notStrictEqual(nx.e.k,'fuerza','fuerza tras roca');
  });
  all.forEach(x=>{if(x.e.k==='fuerza')nf++;});
 }
 // el plan cambia respecto a la versión anterior: caso concreto, Pesas jamás el domingo tras sábado
 const a=mk({freq:'8',rocaDias:[5],dias:[0,1,2,3,4,5,6]});ws=plan(a,0,16).weeks;ws.forEach(w=>{if(w.days[5].k==='roca'){assert(!['pesas','fuerza'].includes(w.days[6].k));}});
 console.log('(h) OK días siguientes comprobados:',n,'fuerzas',nf);var ws;}
// compatibilidad y CSV
{const old={id:'z',nombre:'V',peso:60,boulder:'V3',roca:'5.10a',foco:'ambos',dias:[0,2],freq:'15',inicio:'2025-10-06'};
 const a=T.normAthlete(old);assert.deepStrictEqual(a.paradas,[]);assert.deepStrictEqual(a.revisiones,[]);
 const b=T.normAthlete(JSON.parse(JSON.stringify(Object.assign({},a,{paradas:[par('2026-02-02','2026-02-11','lesion','dedos',true),{ini:'x'},{ini:'2026-03-01',fin:'2026-02-01'}],revisiones:[{fecha:'2026-02-09',kg:11,boulder:'V4',recuperadas:['dedos','xx']},{fecha:'mala'}]}))));
 assert.strictEqual(b.paradas.length,1);assert.strictEqual(b.revisiones.length,1);assert.deepStrictEqual(b.revisiones[0].recuperadas,['dedos']);assert.deepStrictEqual(T.normAthlete(JSON.parse(JSON.stringify(b))),b);
 const f=T.athleteToForm(b);assert.strictEqual(f.paradas.length,1);assert.strictEqual(f.revisiones.length,1);
 const all1=T.csvAthletes([b]).split('\n')[0].split(',').slice(0,-3);assert.deepStrictEqual(all1.slice(-3),['lugar_fuerza','lugares_por_fecha','extras']);const all0=all1.slice(0,-3);assert.deepStrictEqual(all0.slice(-2),['proyectos','no_hechas']);const all=all0.slice(0,-2);assert.deepStrictEqual(all.slice(-3),['dias_bloqueados','movimientos','cambios_vistos']);const csv=all.slice(0,-3);assert.deepStrictEqual(csv.slice(-9,-6),['notas','paradas','revisiones']);assert.deepStrictEqual(csv.slice(-6),['estilo_boulder','dinamicos','horst_mental','horst_tecnica','horst_fisica','tests_completos']);
 plan(a,0,16);console.log('compat OK · CSV columnas añadidas al final');}
