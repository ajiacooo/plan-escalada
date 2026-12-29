const vm=require('vm'),fs=require('fs'),assert=require('assert');assert.deepStrictEqual=(x,y,m)=>assert.strictEqual(JSON.stringify(x),JSON.stringify(y),m);
let code=require('./load').code();
const k=code.lastIndexOf('}');
code=code.slice(0,k)+'\nObject.assign(globalThis.T,{normLog,suggestVar,fuerzaSec,piernasSec,lugarPara,normExtras,doseText,athleteToRow,rowToAthlete,pendingNews,newsHtml,VERSION_CAMBIOS,dayCell,adherence,dayStatus,setsHtml,LUGAR_IDS,setData:(a,l)=>{athletes=a;logs=l;mode="local";}});\n}';
const store={};
const ctx={document:{addEventListener(){},getElementById(){return null;},activeElement:null},window:{addEventListener(){},scrollTo(){}},location:{hash:''},localStorage:{getItem(k){return store[k]||null;},setItem(k,v){store[k]=v;},removeItem(k){delete store[k];}},navigator:{},crypto:{randomUUID:()=>'x'},console,setTimeout,clearTimeout,setInterval,clearInterval,Date,Math,JSON,Promise};
ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(code,ctx);const T=ctx.T;
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return fd(d);};
const START='2026-01-05';
const base={id:'a',nombre:'T',peso:60,anios:4,boulder:'V5',roca:'5.11a',foco:'boulder',dias:[0,1,2,3,4],freq:'nunca',inicio:START,hang:'si',pesasAcceso:'gimnasio',test:10};
const mk=o=>T.normAthlete(Object.assign({},base,o));
const plan=(a,n,from)=>T.generatePlan(a,n||16,false,{from:from||0,today:D(START)});
const LV={principiante:{boulder:'V1',roca:'5.9'},intermedio:{boulder:'V5',roca:'5.11a'},avanzado:{boulder:'V10',roca:'5.13b'}};
const has=w=>w.days.some(e=>e.k==='pesas'||e.fortBlock);
const sessions=(a,n)=>{const out=[];plan(a,n).weeks.forEach(w=>w.days.forEach((e,d)=>{if(e.k==='descanso'||e.k==='parada')return;out.push({w,e,d,date:add(START,w.i*7+d),c:T.content(e,w,a,w.lvl.lvl)});}));return out;};
const fsec=c=>c.secs.find(s=>/^Fortalecimiento/.test(s.h));
/* (a) */
assert.strictEqual(mk({}).quierePesas,true);assert.strictEqual(mk({quierePesas:''}).quierePesas,true);
assert.strictEqual(mk({quierePesas:'no'}).quierePesas,false);assert.strictEqual(mk({quierePesas:false}).quierePesas,false);
assert(plan(mk({})).weeks.filter(w=>!w.taper&&!w.exam).every(has));
assert(plan(mk({quierePesas:'no'})).weeks.every(w=>!has(w)));
assert.strictEqual(T.rowToAthlete({id:'r',nombre:'R',data:{}}).quierePesas,true);
console.log('(a) OK sin campo → fortalecimiento; «no» → nada');
/* (b) */
{for(const [old,nw] of [['gimnasio','gimnasio'],['casa','casa_pesas'],['no','casa_sin']]){
  const raw={id:'m',nombre:'M',notas:'nota',pesasAcceso:old,quierePesas:true,extras:[{fecha:START}],bloqueos:[{ini:START,fin:START}]};
  const a=T.rowToAthlete({id:'m',nombre:'M',data:raw});
  assert.strictEqual(a.lugarFuerza,nw);assert.strictEqual(a.pesasAcceso,old);assert.strictEqual(a.notas,'nota');assert.strictEqual(a.bloqueos.length,1);assert.strictEqual(a.extras[0].k,'yoga');
  const row=T.athleteToRow(a);assert.strictEqual(row.data.lugarFuerza,nw);assert.strictEqual(row.data.pesasAcceso,old);assert.deepStrictEqual(T.rowToAthlete(JSON.parse(JSON.stringify(row))),a);
 }
 assert.strictEqual(mk({lugarFuerza:'parque'}).pesasAcceso,'no');assert.strictEqual(mk({pesasAcceso:undefined}).lugarFuerza,'casa_sin');
 assert.deepStrictEqual(mk({lugares:{[START]:'parque',x:'gimnasio','2026-01-06':'luna'}}).lugares,{[START]:'parque'});
 console.log('(b) OK migración y compatibilidad');}
/* (c) */
{const need={gimnasio:[/barra o goblet/,/rumano/,/Press banca/,/Press militar/,/Remo con mancuerna/,/Fondos/,/polea/,/Y-T-W/,/hollow/,/rueda/,/colgado/],
  casa_pesas:[/goblet/,/rumano con mancuernas/,/búlgara con mancuernas/,/Flexiones/,/Press de hombro/,/apoyado/,/banda/,/Y-T-W/,/hollow/,/dead bug/,/lateral/],
  casa_sin:[/búlgara con pie en silla/,/3-1-1/,/Puente de glúteo a una pierna/,/Zancadas atrás/,/Flexiones/,/Pike/,/Fondos en silla/,/toalla en puerta/,/toalla o banda/,/sin peso/,/hollow/,/dead bug/,/lateral/,/Pantorrilla/],
  parque:[/remo australiano/i,/paralelas/,/Flexiones/,/búlgara en banca/,/Pistol asistida/,/Saltos a banca/,/Zancadas con salto/,/colgado/,/L-sit/]};
 const seen=new Set();
 for(const L in LV)for(const l of T.LUGAR_IDS){
  const a=mk(Object.assign({lugarFuerza:l},LV[L]));
  const ss=sessions(a,30).filter(s=>s.e.k==='pesas');assert(ss.length);
  ss.forEach(s=>{const sec=fsec(s.c);assert(sec,'sec');const names=sec.ej.map(x=>x.nombre).join(' | ');
   need[l].forEach(r=>assert(r.test(names),l+' '+r+' '+names));
   assert.strictEqual(/tuck front lever/.test(names),l==='parque'&&L==='avanzado');
   if(l==='casa_sin')assert(!/mancuerna|barra|polea/i.test(names),names);
   sec.ej.forEach(x=>{assert(x.series>=1&&(x.reps||x.seg>0)&&x.descanso>=0&&x.como.length>=8,x.nombre);assert(x.facil&&x.dificil,'variantes '+x.nombre);assert(!/undefined|NaN/.test(T.doseText(x)+x.facil+x.dificil+x.como));});
   assert(s.c.secs[1].h==='Calentamiento');seen.add((s.w.deload?'descarga':s.w.pk)+'');
   /* dosis por fase */
   const main=sec.ej[0];
   if(!s.w.deload&&(s.w.pk==='fuerza'||s.w.pk==='prio-boulder')){assert.strictEqual(main.descanso,180);assert(main.series>=3&&main.series<=4);assert(parseInt(main.reps)<=6,main.nombre+main.reps);}
   else if(!s.w.deload&&s.w.pk==='base'){assert.strictEqual(main.series,3);assert(parseInt(main.reps)>=8&&parseInt(main.reps)<=12);assert.strictEqual(main.descanso,90);}
  });
 }
 assert(seen.has('fuerza')&&seen.has('base')&&seen.has('descarga'),[...seen]);
 /* tracción ligera si mañana escala duro */
 let n=0;for(const l of T.LUGAR_IDS){const a=mk({lugarFuerza:l});const w=plan(a,1).weeks[0];const e={k:'pesas',light:true};const c=T.content(e,w,a,'intermedio');assert(/ligera/.test(fsec(c).ej.map(x=>x.nombre).join()),l);n++;}
 console.log('(c) OK listas por lugar en fases',[...seen].join(','));}
/* (d) */
{for(const def of ['gimnasio','parque']){
  const a=mk({lugarFuerza:def,dias:[0,2,4]});const s=sessions(a,4).filter(s=>s.e.k==='pesas');
  const other=def==='gimnasio'?'parque':'casa_sin';
  const b=mk({lugarFuerza:def,dias:[0,2,4],lugares:{[s[0].date]:other}});
  const t=sessions(b,4).filter(s=>s.e.k==='pesas');
  assert.strictEqual(t[0].c.fort.lugar,other);assert.strictEqual(t[1].c.fort.lugar,def);
  assert.notStrictEqual(fsec(t[0].c).ej[0].nombre,fsec(s[0].c).ej[0].nombre);
  assert.deepStrictEqual(fsec(t[1].c).ej,fsec(s[1].c).ej);
  assert.deepStrictEqual(T.rowToAthlete(JSON.parse(JSON.stringify(T.athleteToRow(b)))).lugares,b.lugares);
 }
 const a=mk({});const p=sessions(a,12).find(s=>s.e.alt==='piernas'&&!s.e.test);
 for(const l of T.LUGAR_IDS){const b=mk({lugares:{[p.date]:l}});const s=sessions(b,12).find(x=>x.date===p.date);const sec=s.c.secs.find(x=>x.h==='Piernas y potencia');
  assert.strictEqual(s.c.fort.lugar,l);assert(sec.lugar);assert(sec.ej.every(x=>x.facil&&x.dificil),l);
  const nm=sec.ej.map(x=>x.nombre).join();
  if(l==='gimnasio')assert(/sumo/.test(nm)&&/Arrancada/.test(nm));
  if(l==='casa_pesas')assert(/rumano con mancuernas/.test(nm)&&!/sumo/.test(nm));
  if(l==='casa_sin')assert(/Saltos a cajón/.test(nm)&&!/Arrancada|Pistol/.test(nm));
  if(l==='parque')assert(/Pistol/.test(nm)&&/banca o cajón/.test(nm));}
 console.log('(d) OK lugar por fecha, persiste; también en Piernas y potencia');}
/* (e) */
{let n=0;
 const bad={hombro:/Fondos|Pike|lastrad|Press militar|Press de hombro|front lever/i,codo:/^Dominadas|Fondos|front lever/i,rodilla:/Salto|Pistol|Zancada/i,tobillo:/Salto/i,espalda:/Peso muerto/i};
 for(const z of ['hombro','codo','muneca','rodilla','tobillo','espalda'])for(const l of T.LUGAR_IDS)for(const L in LV){
  const a=mk(Object.assign({lugarFuerza:l,lesAct:{[z]:'limita'}},LV[L]));
  const ss=sessions(a,30);
  ss.forEach(s=>s.c.secs.filter(x=>/^Fortalecimiento|Piernas y potencia/.test(x.h)).forEach(sec=>{n++;const names=sec.ej.map(x=>x.nombre);
   if(bad[z])names.forEach(x=>assert(!bad[z].test(x),z+' '+l+' '+x));
   const all=names.join(' | ');
   if(z==='muneca'){names.filter(x=>/Flexiones|Press banca|Pike/.test(x)).forEach(x=>assert(/puños|neutro/.test(x),x));assert(!/Fondos en silla/.test(all));}
   if(z==='codo'&&/^Fort/.test(sec.h)&&!/corto/.test(sec.h))assert(/Remo[^|]*ligero/i.test(all),l+all);
   if(z==='hombro'&&sec.h==='Fortalecimiento')assert(/Remo/i.test(all)&&/Rotación externa/.test(all),l+all);
   if(z==='espalda'){assert(/Puente de glúteo/.test(all),l+all);if(/^Fort/.test(sec.h)&&!/corto/.test(sec.h))assert(/dead bug/.test(all),l+all);}
   if(z==='rodilla'){assert(/Puente/.test(all),l+all);assert(/Sentadilla parcial/.test(all),l+all);}
   assert(sec.ej.length>=3);
  }));
 }
 console.log('(e) OK restricciones en los 4 lugares,',n,'listas');}
/* (f) */
{let weeks=0,blocks=0,full=0;const CL=['tecnica','fuerza','resistencia','potres','aerobica','descarga','puesta','corta_fuerza','corta_libre'];
 for(const freq of ['nunca','15','8'])for(const rocaDias of [[5],[5,6],[4,5,6],[3,4,5,6],[6],[0]])for(const dias of [[0,1,2,3,4],[0,2,4],[0,1,2],[0,1,2,3,4,5,6]])for(const flex of ['baja','media'])for(const extra of [{},{evento:'2026-03-15'},{meses:[2]},{bloqueos:[{ini:'2026-01-12',fin:'2026-01-16'}]},{paradas:[{ini:'2026-02-02',fin:'2026-02-20',motivo:'viaje'}]}]){
  const a=mk(Object.assign({freq,rocaDias,dias,flex},extra));const ws=plan(a,17).weeks;
  ws.slice(0,16).forEach((w,i)=>{
   w.days.forEach((e,d)=>{if(e.k!=='pesas')return;full++;
    const nx=d<6?w.days[d+1]:ws[i+1].days[0];assert(!['fuerza','roca'].includes(nx.k),'víspera '+JSON.stringify([freq,rocaDias,dias,extra,w.i,d,w.days.map(x=>x.k),ws[i+1].days[0].k]));
    assert(!w.post2[d],'post2');});
   if(w.type==='parada'||w.taper||w.exam)return;
   const can=w.days.some(e=>e.k!=='descanso'&&e.k!=='parada'&&e.k!=='evento');
   if(!can&&!w.days.some(e=>e.k==='pesas'))return;
   weeks++;assert(has(w),'falta '+JSON.stringify([freq,rocaDias,dias,flex,extra,w.i,w.days.map(x=>x.k)]));
   const bl=w.days.map((e,d)=>[e,d]).filter(x=>x[0].fortBlock);
   if(!bl.length)return;blocks++;assert.strictEqual(bl.length,1);assert(!w.days.some(e=>e.k==='pesas'));
   const [e,d]=bl[0];if(w.days.some(e=>CL.includes(e.k)))assert(CL.includes(e.k),e.k);
   assert(w.notes.some(n=>/^Fortalecimiento corto dentro de la sesión «.+porque no había día libre/.test(n)),w.notes.join());
   assert(!w.warns.some(n=>/No cabe un día/.test(n)));
   const c=T.content(e,w,a,w.lvl.lvl),sec=c.secs.find(s=>s.h==='Fortalecimiento corto');assert(sec&&sec.lugar);
   assert(sec.ej.length>=5&&sec.ej.slice(0,6).every(x=>x.series===2&&x.facil&&x.dificil),JSON.stringify(sec.ej.map(x=>x.nombre+x.series)));
   if(e.movBlock)assert.strictEqual(c.secs[c.secs.length-1].h,'Movilidad corta');
  });
 }
 assert(blocks>0&&full>0);console.log('(f) OK semanas',weeks,'bloque corto',blocks,'días completos',full);}
/* (g) */
{const a=mk({dias:[0,2,4],quierePesas:'no',quiereYoga:'no'});const w0=plan(a,1).weeks[0];
 const rest=w0.days.map((e,d)=>e.k==='descanso'?d:-1).filter(d=>d>=0);
 const eve=rest.find(d=>w0.days[d+1]&&w0.days[d+1].k==='fuerza')??1;
 const date=add(START,eve),b=mk({dias:[0,2,4],quierePesas:'no',quiereYoga:'no',extras:[{fecha:date,k:'pesas'},{fecha:date,k:'pesas'}]});
 assert.strictEqual(b.extras.length,1);assert.strictEqual(b.extras[0].k,'pesas');
 const w=plan(b,1).weeks[0],e=w.days[eve];assert(e.k==='pesas'&&e.extra);
 if(w.days[eve+1]&&['fuerza','roca','resistencia','potres'].includes(w.days[eve+1].k))assert(e.light&&w.warns.some(x=>/víspera/.test(x)));
 const h0=T.dayCell(b,w0,w0.days[eve],eve,new Set(),START);assert(/data-act="fortadd"/.test(h0)&&/data-act="movadd"/.test(h0));
 assert(/data-act="fortdel"/.test(T.dayCell(b,w,e,eve,new Set(),START)));
 assert.deepStrictEqual(T.rowToAthlete(JSON.parse(JSON.stringify(T.athleteToRow(b)))).extras,b.extras);
 assert.strictEqual(T.adherence(b,plan(b,1).weeks,[],add(START,7)).semana.plan,T.adherence(a,plan(a,1).weeks,[],add(START,7)).semana.plan);
 /* después de salida de ≥2 días: no permitido */
 const r=mk({freq:'8',rocaDias:[5,6],dias:[1,3],quierePesas:'no',quiereYoga:'no'});const wr=plan(r,3).weeks[1];
 assert.strictEqual(wr.days[0].k,'descanso');assert(wr.days[0].post2);
 const h=T.dayCell(r,wr,wr.days[0],0,new Set(),START);assert(!/fortadd/.test(h)&&/movadd/.test(h),h);
 const r2=mk({...r,extras:[{fecha:add(START,7),k:'pesas'}]}),w2=plan(r2,3).weeks[1];assert.strictEqual(w2.days[0].k,'descanso');assert(w2.warns.some(x=>/No se añade fortalecimiento/.test(x)));
 /* exámenes */
 const x=mk({meses:[1],dias:[0,2,4],quiereYoga:'no',extras:[{fecha:add(START,1),k:'pesas'}]}),wx=plan(x,1).weeks[0];
 assert(wx.exam&&wx.days.filter(e=>e.k==='pesas').length===1);
 assert(/en casa \(25 min\)/.test(T.dayCell(x,wx,wx.days[3],3,new Set(),START)));
 const c=T.content(wx.days[1],wx,x,'intermedio');assert.strictEqual(c.name,'Fortalecimiento en casa 25 min');assert.strictEqual(c.min,25);assert.strictEqual(c.fort.lugar,'casa_sin');assert(fsec(c).ej.every(y=>y.series===2||/Pie/.test(y.nombre)));
 assert(plan(mk({meses:[1]}),1).weeks[0].days.every(e=>e.k!=='pesas'&&!e.fortBlock));
 console.log('(g) OK añadir/quitar, avisos, post-roca, exámenes');}
/* (h) */
{const x={facil:'Fácil x.',dificil:'Difícil y.'};
 assert.strictEqual(T.suggestVar('facil',x),'variante más difícil (Difícil y)');assert.strictEqual(T.suggestVar('fallo',x),'variante más fácil (Fácil x)');assert.strictEqual(T.suggestVar('justo',x),'la misma variante');
 const a=mk({lugarFuerza:'parque'}),ex=fsec(sessions(a,2).find(s=>s.e.k==='pesas').c).ej[0];assert(ex.cali&&!ex.load);
 for(const [v,re] of [['facil',/variante más difícil/],['justo',/la misma variante/],['fallo',/variante más fácil/]]){
  T.setData([a],[T.normLog({id:'l',athleteId:'a',fecha:START,tipo:'pesas',minutos:30,rpe:5,ejecucion:{ej:[{id:ex.id,n:ex.nombre,plan:3,sets:[{i:1,val:v}]}]}})]);
  const html=T.setsHtml({done:{k:{0:{done:true,val:v}}},kg:{},cur:{}},ex,'k',a);
  assert(/Última vez/.test(html)&&re.test(html)&&/Próxima vez: /.test(html),html);
 }
 console.log('(h) OK progresión en calistenia');}
/* (i) */
{assert.strictEqual(T.VERSION_CAMBIOS,9);
 const p=mk({cambiosVistos:4,quierePesas:'no'});assert.deepStrictEqual(T.pendingNews(p).map(n=>n.v),[5,6,7,8,9]);
 const h=T.newsHtml(p);assert(/Activar fortalecimiento/.test(h)&&/Elegir dónde lo hago/.test(h));
 const h2=T.newsHtml(mk({cambiosVistos:4}));assert(!/forton/.test(h2)&&/fortlugar/.test(h2));
 assert.strictEqual(T.newsHtml(mk({cambiosVistos:9})),'');
 assert(/act==='forton'.*quierePesas:true/.test(code));
 console.log('(i) OK novedades v5');}
console.log('TEST17 OK');
/* tracción ligera: intensidad también ligera en cualquier fase y lugar */
{for(const l of T.LUGAR_IDS){const a=mk({lugarFuerza:l});plan(a,16).weeks.forEach(w=>{const s=T.fuerzaSec(a,w.lvl.lvl,w,l,{light:true});s.ej.filter(x=>/Remo/.test(x.nombre)).forEach(x=>{assert(/ligera/.test(x.intensidad),l+x.intensidad);assert(x.descanso<=90);});});}console.log('(extra) OK tracción ligera');}
