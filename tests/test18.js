const vm=require('vm'),fs=require('fs'),assert=require('assert');
const EXP=['PROG','PROG_IDS','LUGAR_IDS','VERSION_CAMBIOS','normAthlete','generatePlan','content','level','initialStage','progBlock','formInj','injuryState','pendingNews','newsHtml','estSec','progVerdict','painRule','changeStage','stageOf','maxStage','assignStages','metasCard','metasForm','trainSummary','normLog','athleteToRow','rowToAthlete','athleteToForm','stageEx','setsHtml','metasNotices','doseText'];
function load(html,extra){
 const m=html.match(/<script>\n([\s\S]*?)<\/script>/g);let c=m[m.length-1].replace(/<\/?script>/g,'');const k=c.lastIndexOf('}');
 c=c.slice(0,k)+'\nglobalThis.T={'+(extra?EXP.join(',')+",setData:(a,l)=>{athletes=a;logs=l;mode='local';}":'normAthlete,generatePlan,content')+'};\n}';
 const store={};
 const ctx={document:{addEventListener(){},getElementById(){return null;},activeElement:null},window:{addEventListener(){},scrollTo(){}},location:{hash:''},localStorage:{getItem(k){return store[k]||null;},setItem(k,v){store[k]=v;},removeItem(k){delete store[k];}},navigator:{},crypto:{randomUUID:()=>'x'},console,setTimeout,clearTimeout,setInterval,clearInterval,Date,Math,JSON,Promise};
 ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(c,ctx);return ctx.T;
}
const T=load(require('./load').html(),true);
const golden=require('./golden');
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return fd(d);};
const J=JSON.stringify,START='2026-01-05';
const base={id:'a',nombre:'T',peso:60,anios:4,boulder:'V5',roca:'5.11a',foco:'boulder',dias:[0,1,2,3,4],freq:'nunca',inicio:START,hang:'si',pesasAcceso:'gimnasio',test:10,dominadas:12};
const LV={principiante:{boulder:'V1',roca:'5.9'},intermedio:{boulder:'V5',roca:'5.11a'},avanzado:{boulder:'V10',roca:'5.13b'}};
const ALL=['tr','up','pa','tc','pl','cc'];
const NIV={lastKg:20,lastReps:3,pierna:'pbanca'};
const mk=o=>T.normAthlete(Object.assign({},base,o));
const mm=o=>mk(Object.assign({metasFuerza:true,metas:ALL,metasNivel:NIV},o));
const plan=(a,n,P,from)=>(P||T).generatePlan(a,n||16,false,{from:from||0,today:D(START)});
const sessions=(a,n,P)=>{P=P||T;const out=[],ws=plan(a,n,P).weeks;ws.forEach((w,wi)=>w.days.forEach((e,d)=>{if(e.k==='descanso'||e.k==='parada')return;out.push({w,e,d,wi,ws,date:add(START,w.i*7+d),c:P.content(e,w,a,w.lvl.lvl)});}));return out;};
const sig=(a,P)=>{const ws=plan(a,16,P).weeks;return J(ws.map(w=>[w.pk,w.days,w.notes,w.warns]))+J(sessions(a,16,P).map(s=>[s.c.name,s.c.min,s.c.secs,s.c.why,s.c.src,s.c.fort]));};

/* (a) sin metas: idéntico a la sección 17 */
{let n=0;
 for(const L in LV)for(const l of T.LUGAR_IDS)for(const extra of [{},{freq:'8',rocaDias:[5,6]},{meses:[1],evento:'2026-03-10'},{lesAct:{codo:'limita',rodilla:'leve'},dias:[0,2,4]},{paradas:[{ini:'2026-02-02',fin:'2026-02-20',motivo:'viaje'}],extras:[{fecha:'2026-01-10',k:'pesas'}]}]){
  const raw=Object.assign({},base,LV[L],{lugarFuerza:l},extra);
  const old=sig(T.normAthlete(raw),T);golden.same('s18-'+n,old);
  assert.strictEqual(sig(T.normAthlete(raw),T),old,'sin metas '+J(extra));
  /* interruptor apagado aunque haya datos, o encendido sin elegir nada */
  assert.strictEqual(sig(T.normAthlete(Object.assign({},raw,{metasFuerza:false,metas:ALL,metasNivel:NIV})),T),old);
  assert.strictEqual(sig(T.normAthlete(Object.assign({},raw,{metasFuerza:true,metas:[]})),T),old);
  n++;
 }
 const a=mk({});assert.strictEqual(a.metasFuerza,false);assert.strictEqual(T.metasCard(a,T.formInj(a),'intermedio'),'');assert.strictEqual(T.metasNotices(a),'');
 const b=mm({progresiones:{tr:3,up:9},progDesde:{tr:START},metasAviso:'x'});
 assert.deepStrictEqual(J(T.rowToAthlete(JSON.parse(J(T.athleteToRow(b))))),J(b));assert.strictEqual(J(b.progresiones),J({tr:3}));
 console.log('(a) OK',n,'perfiles idénticos a aa9d54b; ida y vuelta en data');}

/* (b) etapa inicial */
{const st=(o,id)=>T.initialStage(mk({metasNivel:o.n||{},dominadas:o.d==null?null:o.d,peso:60}),id||'tr');
 assert.strictEqual(st({n:{lastKg:20,lastReps:3},d:12}),3);
 assert.strictEqual(st({n:{lastKg:10,lastReps:5},d:10}),2);
 assert.strictEqual(st({d:6}),1);
 assert.strictEqual(st({n:{lastKg:18,lastReps:3}}),3);assert.strictEqual(st({n:{lastKg:17.5,lastReps:3}}),2);
 assert.strictEqual(st({n:{lastKg:25,lastReps:2},d:12}),2);assert.strictEqual(st({n:{bloqueo:12}}),4);
 assert.strictEqual(st({n:{pierna:'pbanca'}},'up'),3);assert.strictEqual(st({n:{pierna:'bsp'}},'up'),1);assert.strictEqual(st({n:{pierna:'plastre'}},'up'),6);
 ['pa','tc','pl','cc'].forEach(id=>assert.strictEqual(st({},id),1));
 const s=T.assignStages(mm({progresiones:{}}),null);assert.strictEqual(J(s.progresiones),J({tr:3,up:3,pa:1,tc:1,pl:1,cc:1}));
 /* al volver a guardar se respeta la etapa; si cambian los datos se reasigna */
 const low=T.normAthlete(Object.assign({},s,{progresiones:Object.assign({},s.progresiones,{tr:2})}));
 assert.strictEqual(T.assignStages(low,low).progresiones.tr,2);
 assert.strictEqual(T.assignStages(T.normAthlete(Object.assign({},low,{metasNivel:{lastKg:20,lastReps:3,bloqueo:11,pierna:'pbanca'}})),low).progresiones.tr,4);
 console.log('(b) OK etapas iniciales');}

/* (c) elegibilidad */
{const why=(o,id)=>{const a=mm(o);return T.progBlock(a,id||'tr',T.formInj(a),T.level(a).lvl);};
 assert.strictEqual(why({}),'');
 assert(/codo restringido/.test(why({lesAct:{codo:'limita'}})));assert(/codo vulnerable/.test(why({lesAct:{codo:'leve'}})));
 assert(/hombro vulnerable/.test(why({lesPrev:{hombro:'menos6'}})));assert(/hombro restringido/.test(why({lesAct:{hombro:'rehab'}})));
 assert(/2 años/.test(why({anios:1.5})));assert(/2 años/.test(why({anios:null})));assert(/intermedio o avanzado/.test(why(LV.principiante)));
 assert.strictEqual(why({metasNivel:{lastKg:10,lastReps:5}}),'');assert.strictEqual(why({metasNivel:{}}),'');
 for(const z of ['rodilla','tobillo'])assert(why({lesAct:{[z]:'limita'}},'pl').includes(z));
 for(const id of ['up','pa','tc'])assert(/rodilla/.test(why({lesAct:{rodilla:'limita'}},id)));
 assert(/espalda/.test(why({lesAct:{espalda:'limita'}},'cc')));assert.strictEqual(why({lesAct:{espalda:'limita'}},'up'),'');
 const p=mm(Object.assign({progresiones:{pl:4},metasNivel:NIV},LV.principiante));
 assert.strictEqual(T.maxStage('pl','principiante'),1);assert.strictEqual(T.stageOf(p,'pl','principiante'),1);assert.strictEqual(T.maxStage('pl','intermedio'),3);assert.strictEqual(T.maxStage('pl','avanzado'),4);
 const html=T.metasForm(T.athleteToForm(mm({lesAct:{codo:'limita'}})));assert(/id="f-prog-tr" checked disabled/.test(html)&&/No disponible: codo restringido/.test(html),html);
 /* con la zona restringida no entra en ninguna sesión; espalda en TC 2 cambia a puente */
 sessions(mm({lesAct:{codo:'limita'},dias:[0,2,4]}),12).forEach(s=>assert(!s.c.secs.some(x=>x.ej.some(e=>/^prog-tr/.test(e.id)))));
 sessions(mm({lesAct:{espalda:'limita'},progresiones:{tc:2},dias:[0,2,4]}),12).forEach(s=>s.c.secs.forEach(x=>x.ej.forEach(e=>{if(/^prog-/.test(e.id))assert(!/Peso muerto|^prog-tc-2|^prog-cc/.test(e.id+e.nombre),e.nombre);})));
 console.log('(c) OK elegibilidad');}

/* (d) orden, ≤60 min, rotación, TR ≤2 y nunca víspera */
const group=x=>/^prog-(pogo|pl)/.test(x.id)?0:/^prog-tr/.test(x.id)||/^En muro/.test(x.nombre)?1:/^prog-(up|pa|tc)/.test(x.id)?2:/^prog-cc/.test(x.id)?3:4;
{let ses=0,max=0,trWeeks=0,rot=0,dedosTR=0,pesasTR=0,two=0;
 const idsOf=c=>Array.from(new Set([].concat(...c.secs.map(s=>s.ej.map(e=>(/^prog-([a-z]+)-/.exec(e.id)||[])[1]))).filter(Boolean)));
 for(const L of ['intermedio','avanzado','principiante'])for(const l of T.LUGAR_IDS)for(const cfg of [{dias:[0,2,4]},{dias:[0,1,2,3,4]},{freq:'8',rocaDias:[5,6]},{dias:[0,3],freq:'15'},{meses:[2],dias:[1,3,5]}])for(const niv of [{},{progresiones:{tr:7,up:6,pa:3,tc:4,pl:4,cc:3}},{progresiones:{tr:2,up:1,pa:1,tc:2,pl:2,cc:2}}]){
  const a=mm(Object.assign({lugarFuerza:l},LV[L],cfg,niv));
  const ss=sessions(a,30),byWeek={};
  const lows=new Set();
  ss.forEach(s=>{
   const hasTR=s.c.secs.some(x=>x.ej.some(e=>/^prog-tr/.test(e.id)));
   if(hasTR){byWeek[s.wi]=(byWeek[s.wi]||0)+1;
    const nx=s.d<6?s.w.days[s.d+1]:s.ws[s.wi+1]&&s.ws[s.wi+1].days[0];
    assert(!nx||!['fuerza','corta_fuerza','roca'].includes(nx.k),'víspera '+J([L,cfg,s.wi,s.d,s.w.days.map(e=>e.k)]));
    if(s.e.k==='fuerza')dedosTR++;else pesasTR++;
    assert(L!=='principiante');}
   if(s.e.k==='fuerza'&&s.e.alt==='dedos'&&hasTR)assert(!s.c.secs.some(x=>x.ej.some(e=>e.nombre==='Dominadas lastradas')));
   const sec=s.c.secs.find(x=>x.h==='Fortalecimiento');
   if(!sec||!sec.ej.some(e=>/^prog-/.test(e.id)))return;
   ses++;
   const noTR=!sec.ej.some(e=>/^prog-tr/.test(e.id));const g=sec.ej.map(x=>noTR&&/Remo|[Dd]ominadas o/.test(x.nombre)&&!/^prog/.test(x.id)?1:group(x));assert.strictEqual(J(g),J(g.slice().sort()),'orden '+J(sec.ej.map(e=>e.nombre)));
   const warm=(L==='principiante'?300:L==='avanzado'?600:450)+180;
   const min=(T.estSec(sec.ej)+warm)/60;max=Math.max(max,min);assert(min<=60.01,'duración '+min+' '+J([L,l,cfg,niv,sec.ej.map(e=>e.nombre+' '+e.series)]));
   assert(s.c.min<=60);
   const low=idsOf({secs:[sec]}).filter(i=>['up','pa','tc'].includes(i));assert(low.length>=1&&low.length<=2,J(low));low.forEach(i=>lows.add(i));
   if(!s.e.short){const nm=sec.ej.map(e=>e.nombre+' '+e.id).join();assert(/Flexiones|Press|Fondos|Pike/.test(nm)&&/Rotación externa/.test(nm)&&/[Cc]ore/.test(nm),'antagonistas '+nm);
    assert(!sec.ej.some(e=>!/^prog-/.test(e.id)&&/Sentadilla con barra|Peso muerto rumano$|Saltos a banca|Zancadas con salto|Pistol asistida en/.test(e.nombre)));}
   let contacts=0;sec.ej.forEach(e=>{if(/^prog-pl/.test(e.id))contacts+=e.series*parseInt(e.reps)*(/por lado/.test(e.reps)?2:1);});assert(contacts<=40,'contactos '+contacts);
  });
  Object.values(byWeek).forEach(n=>{assert(n<=2,'TR '+n);trWeeks++;if(n===2)two++;});
  if(lows.size){assert.strictEqual(lows.size,3,'rotación '+J([L,l,cfg,[...lows]]));rot++;}
 }
 assert(ses>0&&dedosTR>0&&pesasTR>0&&trWeeks>0&&rot>0);
 console.log('(d) OK sesiones',ses,'máx estimado',max.toFixed(1),'min; semanas con TR',trWeeks,'(con 2:',two+'); en Dedos y tracción',dedosTR,'en fortalecimiento',pesasTR);
 /* Piernas y potencia usa UP/PA/TC/PL */
 const p=sessions(mm({}),12).find(s=>s.e.alt==='piernas'&&!s.e.test);const sec=p.c.secs.find(x=>x.h==='Piernas y potencia');
 assert(sec.ej[0].id==='prog-pogo'&&/^prog-pl/.test(sec.ej[1].id)&&sec.ej.some(e=>/^prog-(up|pa|tc)/.test(e.id)));
 assert(!sec.ej.some(e=>/^(Sentadilla profunda|Peso muerto sumo|Arrancada)/.test(e.nombre)),J(sec.ej.map(e=>e.nombre)));
 console.log('(d2) OK Piernas y potencia con progresiones');}

/* (e) mantenimiento */
{const a=mm({dias:[0,2,4]}),ss=sessions(a,30);const ref={},seen=new Set();
 const items=s=>[].concat(...s.c.secs.map(x=>x.ej)).filter(e=>/^prog-(tr|up|pa|tc|pl|cc)-/.test(e.id));
 T.PROG_IDS.forEach(id=>T.PROG[id].etapas.forEach((x,i)=>T.stageEx(id,i+1,'intermedio',{}).forEach(e=>{ref[e.id]=e.series;})));
 ss.forEach(s=>{const w=s.w,m=w.deload||w.type==='reentrada'||['resistencia','potres','prio-vias','descarga'].includes(w.pk);
  items(s).forEach(e=>{if(m){seen.add(w.deload?'descarga':w.pk);assert(e.mant,'mant '+w.pk+e.id);assert.strictEqual(e.series,Math.max(1,Math.round(ref[e.id]/2)),'mitad '+w.pk+' '+e.id+' '+s.e.k);}
   else if(!s.e.light&&!s.e.m&&!s.e.lite)assert(!e.mant,w.pk+e.id);});});
 const re=mm({dias:[0,2,4],paradas:[{ini:'2026-01-19',fin:'2026-02-06',motivo:'viaje'}]});
 let nr=0;sessions(re,8).filter(s=>s.w.type==='reentrada').forEach(s=>items(s).forEach(e=>{nr++;assert(e.mant);}));
 const free=plan(mm({dias:[0,2,4],meses:[1]}),1).weeks[0].days.findIndex(e=>e.k==='descanso');
 const ex=mm({dias:[0,2,4],meses:[1],extras:[{fecha:add(START,free),k:'pesas'}]});
 let ne=0;sessions(ex,1).filter(s=>s.e.k==='pesas').forEach(s=>{items(s).forEach(e=>{ne++;assert(e.mant);});});
 assert(seen.size>=2&&nr>0&&ne>0,J([[...seen],nr,ne]));
 /* misma etapa */
 assert(ss.every(s=>items(s).every(e=>/^prog-(tr-3|up-3|pa-1|tc-1|pl-1|cc-1)-/.test(e.id))));
 console.log('(e) OK mantenimiento en',[...seen].join(),'reentrada',nr,'exámenes',ne);}

/* (f) avisos, botones y dolor */
{const a=mm({progresiones:{tr:3,up:3,pl:1,cc:3}});
 const ex=T.stageEx('tr',3,'intermedio',{lugar:'parque'});
 const log=(i,date,val,crit,o)=>T.normLog(Object.assign({id:'l'+i,athleteId:'a',fecha:date,tipo:'pesas',minutos:40,rpe:5,ejecucion:{ej:ex.map((e,k)=>({id:e.id,n:e.nombre,plan:e.series,crit:k===0&&crit,sets:Array.from({length:e.series},(z,j)=>({i:j+1,val:val}))}))}},o));
 const v=(logs,cur,aa)=>T.progVerdict(aa||a,'tr',logs,cur,'intermedio');
 assert.strictEqual(v([log(1,START,'facil',true)]),'');
 assert.strictEqual(v([log(1,START,'facil',false),log(2,add(START,3),'facil',true)]),'subir');
 assert.strictEqual(v([log(1,START,'facil',true),log(2,add(START,3),'facil',false)]),'');
 assert.strictEqual(v([log(1,START,'facil',true),log(2,add(START,3),'justo',true)]),'');
 assert.strictEqual(v([log(1,START,'facil',false)],log(9,add(START,5),'facil',true).ejecucion),'subir');
 assert.strictEqual(v([log(1,START,'fallo'),log(2,add(START,3),'fallo')]),'bajar');
 assert.strictEqual(v([log(1,START,'fallo'),log(2,add(START,3),'justo')]),'');
 assert.strictEqual(v([log(1,START,'facil',true),log(2,add(START,3),'facil',true)],null,mm({progresiones:{tr:7}})),'');
 assert.strictEqual(v([log(1,START,'facil',true),log(2,add(START,3),'facil',true)],null,T.normAthlete(Object.assign({},a,{progDesde:{tr:add(START,9)}}))),'');
 T.setData([a],[log(1,START,'facil',true),log(2,add(START,3),'facil',true)]);
 const h=T.metasNotices(a);assert(/Listo para la etapa 4/.test(h)&&/data-act="pgup"/.test(h),h);
 const card=T.metasCard(a,T.formInj(a),'intermedio');assert(/etapa 3 de 7/.test(card)&&/data-act="pgup"/.test(card)&&/data-act="pgdown"/.test(card)&&/La fuerza de dedos sigue siendo la prioridad/.test(card)&&/criterio del plan/.test(card));
 T.setData([a],[log(1,START,'fallo'),log(2,add(START,3),'fallo')]);assert(/Bajar etapa/.test(T.metasNotices(a)));
 /* sesiones en mantenimiento no cuentan */
 const mant=log(3,add(START,4),'facil',true);mant.ejecucion.ej.forEach(e=>e.mant=true);
 assert.strictEqual(v([log(1,START,'justo'),log(2,add(START,3),'facil',true),mant]),'');
 /* dolor */
 const pl=(i,d,zona,dolor)=>T.normLog({id:'p'+i,athleteId:'a',fecha:d,tipo:'pesas',minutos:30,rpe:5,dolor:dolor,zona:zona});
 assert.strictEqual(T.painRule(a,pl(1,START,'codo',2),[]),null);assert.strictEqual(T.painRule(a,pl(1,START,'dedos',8),[]),null);
 assert.strictEqual(T.painRule(mk({}),pl(1,START,'codo',8),[]),null);
 const r1=T.normAthlete(T.painRule(a,pl(1,START,'codo',4),[pl(1,START,'codo',4)]));
 assert.strictEqual(r1.progresiones.tr,2);assert(r1.metas.includes('tr'));assert(/etapa 2/.test(r1.metasAviso));
 const r2=T.normAthlete(T.painRule(r1,pl(2,add(START,3),'hombro',3),[pl(1,START,'codo',4),pl(2,add(START,3),'hombro',3)]));
 assert(!r2.metas.includes('tr'));assert.strictEqual(r2.lesAct.hombro,'leve');assert(T.formInj(r2).zones.hombro.vulnerable);assert(/quitamos/.test(r2.metasAviso));
 assert(/hombro vulnerable/.test(T.progBlock(r2,'tr',T.formInj(r2),'intermedio')));
 console.log('(f) OK avisos de subir/bajar, botones y regla de dolor');}

/* (g) variantes por lugar y formato */
{let n=0;
 for(const id of T.PROG_IDS)T.PROG[id].etapas.forEach((et,i)=>{
  et.ej.concat(T.PROG[id].aux||[]).forEach(d=>{assert(d.loc?T.LUGAR_IDS.every(l=>d.loc[l]):id==='pl',id+d.n);});
  for(const L of Object.keys(LV))for(const l of T.LUGAR_IDS){const ej=T.stageEx(id,i+1,L,{lugar:l});ej.forEach(x=>{n++;assert(x.series>=1&&(x.reps||x.seg)&&x.descanso>0&&x.como.length>10&&x.facil&&x.dificil,x.nombre);assert(!/undefined|NaN/.test(T.doseText(x)+x.como));});}
 });
 assert.notStrictEqual(T.stageEx('tr',1,'intermedio',{lugar:'parque'})[0].como,T.stageEx('tr',1,'intermedio',{lugar:'casa_pesas'})[0].como);
 assert.strictEqual(J(T.PROG_IDS.map(id=>T.PROG[id].etapas.length)),J([7,6,3,4,4,3]));
 console.log('(g) OK variantes por lugar',n,'ejercicios');}

/* (h) novedades v6 */
{assert.strictEqual(T.VERSION_CAMBIOS,9);
 const p=mk({cambiosVistos:5,metasNivel:{}});assert.strictEqual(J(T.pendingNews(p).map(x=>x.v)),'[6,7,8,9]');
 const h=T.newsHtml(p);assert(/Configurar mis metas/.test(h)&&!/dominada con lastre de al menos/.test(h),h);
 assert(!/todavía no/.test(T.newsHtml(mm({cambiosVistos:5}))));
 assert.strictEqual(T.newsHtml(mk({cambiosVistos:9})),'');
 console.log('(h) OK novedades v6');}
console.log('TEST18 OK');
