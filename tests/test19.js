const vm=require('vm'),fs=require('fs'),assert=require('assert');
const EXP=['VERSION_CAMBIOS','normAthlete','generatePlan','content','nameOf','level','pendingNews','newsHtml','csvAthletes','athleteToRow','rowToAthlete','athleteToForm',
 'pyramid','goalInfo','goalNote','movSetStage','movAdd','movStage','movCount','movCriterio','movSugeridos','movNoApto','MOVS','trainSummary','exKey','adherence','normLog','misMetasCard','viewMetas','addEncadene','durTxt','paradaSugerida'];
function load(html,full){
 const m=html.match(/<script>\n([\s\S]*?)<\/script>/g);let c=m[m.length-1].replace(/<\/?script>/g,'');const k=c.lastIndexOf('}');
 c=c.slice(0,k)+'\nglobalThis.T={'+(full?EXP.join(',')+",setData:(a,l)=>{athletes=a;logs=l;mode='local';S.sel=a[0].id;}":'normAthlete,generatePlan,content,csvAthletes')+'};\n}';
 const store={};
 const ctx={document:{addEventListener(){},getElementById(){return null;},activeElement:null},window:{addEventListener(){},scrollTo(){}},location:{hash:''},localStorage:{getItem(k){return store[k]||null;},setItem(k,v){store[k]=v;},removeItem(k){delete store[k];}},navigator:{},crypto:{randomUUID:()=>'u'+Math.random()},console,setTimeout,clearTimeout,setInterval,clearInterval,Date,Math,JSON,Promise};
 ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(c,ctx);return ctx.T;
}
const T=load(require('./load').html(),true);
const golden=require('./golden');
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return fd(d);};
const J=JSON.stringify,START='2026-01-05';
const base={id:'a',nombre:'T',peso:60,anios:4,boulder:'V5',roca:'5.11a',foco:'boulder',dias:[0,2,4],freq:'nunca',inicio:START,hang:'si',pesasAcceso:'gimnasio',test:10,dominadas:12};
const LV={principiante:{boulder:'V1',roca:'5.9'},intermedio:{boulder:'V5',roca:'5.11a'},avanzado:{boulder:'V10',roca:'5.13b'}};
const mk=o=>T.normAthlete(Object.assign({},base,o));
const plan=(a,n,P,from,today)=>(P||T).generatePlan(a,n||16,false,{from:from||0,today:D(today||START)});
const sess=(a,n,P,today)=>{P=P||T;const out=[];plan(a,n,P,0,today).weeks.forEach(w=>w.days.forEach((e,d)=>{if(e.k==='descanso'||e.k==='parada')return;out.push({w,e,d,date:add(START,w.i*7+d),c:P.content(e,w,a,w.lvl.lvl)});}));return out;};
const sig=(a,P)=>{const ws=plan(a,24,P).weeks;return J(ws.map(w=>[w.pk,w.label,w.type,w.cw,w.ciclo,w.cicloTxt,w.days,w.notes,w.warns,w.test,w.revision]))+J(sess(a,24,P).map(s=>[s.c.name,s.c.min,s.c.secs,s.c.why,s.c.src,s.c.fort]));};
const par=(ini,n,o)=>Object.assign({ini:add(START,ini),fin:add(START,ini+n-1),motivo:'viaje'},o||{});
const sm=(ini,n,o)=>par(ini,n,Object.assign({tipo:'sinmuro',equipo:['tabla','barra'],lugar:'casa',roca:false},o||{}));

/* (a) sin campos nuevos: plan idéntico a metas-fuerza */
{let n=0;
 for(const L in LV)for(const extra of [{},{freq:'8',rocaDias:[5,6]},{freq:'15',dias:[0,1,2,3,4]},{meses:[2],evento:'2026-03-10'},{lesAct:{codo:'limita',rodilla:'leve',dedos:'rehab'}},
   {paradas:[par(28,19)]},{paradas:[par(28,30,{motivo:'lesion',zona:'dedos'})]},{paradas:[par(14,9)],bloqueos:[{ini:add(START,49),fin:add(START,50)}],extras:[{fecha:add(START,5),k:'pesas'}]},
   {metasFuerza:true,metas:['tr','up','pa','tc','pl','cc'],metasNivel:{lastKg:20,lastReps:3,pierna:'pbanca'}},{flex:'baja',quiereYoga:'si',lugarFuerza:'parque'}]){
  const raw=Object.assign({},base,LV[L],extra);
  golden.same('s19-'+n,sig(T.normAthlete(raw),T),L+' '+J(extra));n++;
 }
 console.log('(a) OK',n,'perfiles idénticos a metas-fuerza (24 semanas)');}

/* (b) paradas antiguas = parada; datos nuevos ida y vuelta en data */
{const a=mk({paradas:[{ini:'2026-02-02',fin:'2026-02-20',motivo:'viaje'}]});
 assert.strictEqual(a.paradas[0].tipo,'parada');assert(!('equipo' in a.paradas[0]));
 assert.strictEqual(plan(a).weeks[4].type,'parada');
 const b=mk({paradas:[sm(28,14,{equipo:['nada','x'],lugar:'zz'})],metaGrado:{boulder:'V7',roca:'x',fecha:'2026-09-01'},encadenes:[{fecha:'2026-01-07',tipo:'boulder',grado:'V6',nombre:'B',estilo:'flash'},{fecha:'x',tipo:'boulder',grado:'V6'}],metasMov:['talon','romos','placa'],movEtapas:{talon:2},movCuenta:{talon:3}});
 assert.deepStrictEqual(J(b.paradas[0].equipo),'[]');assert.strictEqual(b.paradas[0].lugar,'casa');
 assert.strictEqual(b.encadenes.length,1);assert.strictEqual(J(b.metasMov),J(['talon','romos']));assert.strictEqual(b.metaGrado.roca,'');
 assert.strictEqual(J(T.rowToAthlete(JSON.parse(J(T.athleteToRow(b))))),J(b));
 assert.strictEqual(T.athleteToRow(b).data.encadenes.length,1);
 console.log('(b) OK tipo por defecto y persistencia en data');}

/* (c) sin muro no avanza el ciclo; regreso según duración */
{const pos=w=>w.ciclo+':'+w.cw;
 const ref=plan(mk({}),20).weeks.map(pos);
 const run=(days,o)=>plan(mk({paradas:[sm(14,days,o)]}),20).weeks;
 /* 7 días (<14): sigue donde iba con ~70 % */
 let w=run(7);
 assert.strictEqual(w[2].type,'sinmuro');assert.strictEqual(w[2].label,'Sin muro');assert.strictEqual(w[2].cw,null);
 assert.strictEqual(w[3].type,'train');assert.strictEqual(pos(w[3]),ref[2]);assert(w[3].v70);assert(!w[4].v70);
 assert(/Vuelves de 7 días sin muro.*70 %/.test(w[3].notes.join(' ')));
 const vol=(a,i)=>sess(a,8).filter(s=>s.w.i===i&&s.e.k==='tecnica')[0].c.secs.flatMap(s=>s.ej).filter(x=>x.bloque).map(x=>x.series);
 const a7=mk({paradas:[sm(14,7)]});
 assert(vol(a7,3).reduce((s,x)=>s+x,0)<vol(mk({}),2).reduce((s,x)=>s+x,0),'70 %');
 /* 14-27: una semana de reentrada */
 w=run(21);
 assert.strictEqual(J(w.slice(2,7).map(x=>x.type)),J(['sinmuro','sinmuro','sinmuro','reentrada','train']));
 assert.strictEqual(pos(w[6]),ref[2]);assert(!w[6].v70&&!w[5].v70);
 assert(/Vuelves de 3 semanas sin muro: 1 semana de Reentrada/.test(w[5].notes.join(' ')),w[5].notes.join(' '));
 assert(!/de parada/.test(w[5].notes.join(' ')));
 /* ≥28 con tabla o bloque: 2 semanas y retoma la fase */
 for(const eq of [['tabla'],['bloque']]){
  w=run(35,{equipo:eq});
  assert.strictEqual(J(w.slice(7,9).map(x=>x.type)),J(['reentrada','reentrada']));assert.strictEqual(pos(w[9]),ref[2]);
  assert(/2 semanas de Reentrada y después retomas/.test(w[7].notes.join(' ')));
 }
 /* ≥28 sin tabla ni bloque: regla de paradas ≥28 (reinicio desde base) */
 w=run(35,{equipo:['barra','banda']});
 assert.strictEqual(J(w.slice(7,9).map(x=>x.type)),J(['reentrada','reentrada']));
 assert(/reinicias desde la fase base/.test(w[7].notes.join(' ')));
 assert.strictEqual(w[9].label,'Base (reinicio)');
 const ref2=plan(mk({paradas:[par(14,35)]}),20).weeks;
 assert.strictEqual(J(w.slice(7).map(x=>[x.pk,x.cw])),J(ref2.slice(7).map(x=>[x.pk,x.cw])),'igual que parada ≥28');
 /* parada seguida de sin muro: se aplica la regla más estricta */
 w=plan(mk({paradas:[par(14,21),sm(35,7)]}),12).weeks;
 assert.strictEqual(J(w.slice(2,9).map(x=>x.type)),J(['parada','parada','parada','sinmuro','reentrada','reentrada','train']));
 /* periodo abierto: llega al domingo de esta semana */
 w=plan(mk({paradas:[sm(14,1,{fin:''})]}),8,T,0,add(START,30)).weeks;
 assert.strictEqual(J(w.slice(2,6).map(x=>x.type)),J(['sinmuro','sinmuro','sinmuro','reentrada']));
 assert.strictEqual(T.paradaSugerida(mk({paradas:[sm(0,1,{fin:''})]}),[{athleteId:'a',fecha:START}],D(add(START,30))),null);
 console.log('(c) OK sin muro pausa el ciclo y reglas de regreso');}

/* (d) sesiones SM-A/B/C según días, fase, equipo y roca */
{const wkSm=(o,p,idx)=>{const a=mk(Object.assign({paradas:[sm(idx==null?14:idx*7,7,p)]},o||{}));const w=plan(a,idx==null?3:idx+1).weeks[idx==null?2:idx];return{a,w,ks:w.days.map(e=>e.k).filter(k=>/^sm_/.test(k)).sort(),txt:k=>{const d=w.days.findIndex(e=>e.k===k);return J(T.content(w.days[d],w,a,w.lvl.lvl));},c:k=>{const d=w.days.findIndex(e=>e.k===k);return T.content(w.days[d],w,a,w.lvl.lvl);}};};
 assert.strictEqual(J(wkSm().ks),J(['sm_a','sm_b','sm_c']));
 assert.strictEqual(J(wkSm({dias:[0,1,2,3,4,5]}).ks),J(['sm_a','sm_b','sm_c']),'máximo 3');
 assert.strictEqual(J(wkSm({dias:[1]}).ks),J(['sm_a']));
 /* 2 días: fase de fuerza omite B; en otra fase entra B */
 const fz=wkSm({dias:[0,3]},null,0);assert.strictEqual(fz.w.phase,'fuerza');assert.strictEqual(J(fz.ks),J(['sm_a','sm_c']));
 const po=wkSm({dias:[0,3]},null,3);assert.strictEqual(po.w.phase,'potres');assert.strictEqual(J(po.ks),J(['sm_a','sm_b']));
 /* equipo */
 let s=wkSm();assert(/Colgadas máximas de 10 s/.test(s.txt('sm_a'))&&/menos 10 %: \+3,0 kg/.test(s.txt('sm_a')),s.txt('sm_a'));
 assert(/Repetidores 7 s \/ 3 s/.test(s.txt('sm_b'))&&/Dominadas/.test(s.txt('sm_a'))&&/Bloqueos a 90/.test(s.txt('sm_a'))&&/Flexiones/.test(s.txt('sm_a'))&&/Rotación externa/.test(s.txt('sm_a')));
 assert(/Saltos a un escalón/.test(s.txt('sm_c'))&&/Pies precisos/.test(s.txt('sm_c'))&&/Equilibrio/.test(s.txt('sm_c'))&&/Cadera a la pared/.test(s.txt('sm_c'))&&/Visualización/.test(s.txt('sm_c')));
 assert(!/Travesía baja/.test(s.txt('sm_c')));assert(/Travesía baja/.test(wkSm({},{lugar:'parque'}).txt('sm_c')));
 s=wkSm(LV.principiante);assert(/Colgadas suaves de 10 s/.test(s.txt('sm_a'))&&!/máximas de 10 s/.test(s.txt('sm_a')));
 s=wkSm({},{equipo:['bloque']});assert(/no-hang/.test(s.txt('sm_a'))&&/24,0 kg por mano/.test(s.txt('sm_a'))&&/Remo con toalla/.test(s.txt('sm_a'))&&/sin barra/.test(s.txt('sm_b')));
 s=wkSm({},{equipo:[]});assert(/Pinzas con un libro/.test(s.txt('sm_a'))&&/Rollos de dedos/.test(s.txt('sm_a'))&&!/Colgadas en barra/.test(s.txt('sm_a'))&&/pasa de 3 semanas/.test(s.txt('sm_a')));
 assert(/pasa de 3 semanas/.test(s.w.notes.join(' ')));
 s=wkSm({},{equipo:['barra']});assert(/Colgadas en barra con toalla/.test(s.txt('sm_a'))&&/Circuito: colgada/.test(s.txt('sm_b')));
 s=wkSm({lesAct:{dedos:'limita'}});assert(/Abrahangs/.test(s.txt('sm_a'))&&!/máximas de 10 s/.test(s.txt('sm_a'))&&!/Repetidores/.test(s.txt('sm_b')));
 s=wkSm({lesAct:{rodilla:'limita'}});assert(!/Saltos a un escalón|Pistol|Cadera a la pared/.test(s.txt('sm_c')));
 s=wkSm({metasFuerza:true,metas:['tr','up','cc'],metasNivel:{lastKg:20,lastReps:3}});assert(/prog-tr-3/.test(s.txt('sm_a'))&&/prog-up-/.test(s.txt('sm_c'))&&/prog-cc-/.test(s.txt('sm_c')));
 /* estructura de la sección 15 en cada ejercicio */
 let n=0;
 for(const L in LV)for(const eq of [['tabla','barra','pesas','banda'],['bloque'],['barra'],[]])for(const lugar of ['casa','parque']){
  const x=wkSm(LV[L],{equipo:eq,lugar:lugar});
  for(const k of x.ks){const c=x.c(k);assert.strictEqual(c.secs[0].h,'Seguridad y prevención');assert.strictEqual(c.secs[1].h,'Calentamiento');
   c.secs.slice(1).forEach(sc=>sc.ej.forEach(e=>{n++;assert(e.series>0&&(e.reps||e.seg)&&e.como&&e.facil&&e.dificil,k+' '+e.nombre);}));}
 }
 /* roca: con «sí» se mantiene el patrón y SM-A no queda pegada; con «no» no hay roca */
 for(const rd of [[5],[5,6],[2],[3]]){
  const y=wkSm({freq:'8',rocaDias:rd,dias:[0,1,2,3,4,5,6]},{roca:true});
  assert(y.w.days.some(e=>e.k==='roca'),'roca '+rd);
  const i=y.w.days.findIndex(e=>e.k==='sm_a');
  if(i>=0)assert(!(y.w.days[i+1]&&y.w.days[i+1].k==='roca')&&!(y.w.days[i-1]&&y.w.days[i-1].k==='roca'),'SM-A pegada a roca '+rd+' '+y.w.days.map(e=>e.k));
  const no=wkSm({freq:'8',rocaDias:rd},{roca:false});assert(!no.w.days.some(e=>e.k==='roca'));
 }
 /* periodo corto dentro de una semana: solo esos días cambian; la semana avanza */
 {const a=mk({paradas:[sm(14,3)]}),w=plan(a,4).weeks[2],r=plan(mk({}),4).weeks[2];
  assert.strictEqual(w.type,'train');assert.strictEqual(w.cw,r.cw);
  w.days.forEach((e,d)=>{if(d<3&&!['descanso','pesas','yoga'].includes(r.days[d].k))assert(/^sm_/.test(e.k),e.k);if(d>=3)assert(!/^sm_/.test(e.k));});}
 /* bloqueo en semana sin muro: se reprograma como las demás */
 {const a=mk({paradas:[sm(14,7)],bloqueos:[{ini:add(START,14),fin:add(START,14)}]}),w=plan(a,3).weeks[2];assert.strictEqual(w.days[0].bloq,true);}
 console.log('(d) OK sesiones sin muro,',n,'ejercicios completos');}

/* (e) pirámide, ritmo y notas */
{const e=(g,n,t)=>Array.from({length:n},(x,i)=>({fecha:START,tipo:t||'boulder',grado:g,nombre:'',estilo:'trabajado',id:g+i}));
 let p=T.pyramid('V6','boulder',[]);assert.strictEqual(J(p.rows.map(r=>[r.need,r.grado])),J([[1,'V6'],[2,'V5'],[4,'V4'],[8,'V3']]));
 assert(p.baseIncompleta&&!p.listo&&!p.lograda);
 p=T.pyramid('V6','boulder',[].concat(e('V5',3),e('V4',4),e('V3',8)));assert(p.listo&&!p.lograda&&p.rows[1].done===2);
 p=T.pyramid('V6','boulder',[].concat(e('V7',1)));assert(p.lograda);
 assert.strictEqual(T.pyramid('V1','boulder',[]).rows.length,2);
 assert.strictEqual(J(T.pyramid('5.11a','roca',[]).rows.map(r=>r.grado)),J(['5.11a','5.10d','5.10c','5.10b']));
 const a=mk({metaGrado:{boulder:'V7',fecha:'2026-03-01'}});
 let g=T.goalInfo(a,'boulder',D(START));assert.strictEqual(g.diff,2);assert.strictEqual(J(g.meses),J([8,12]));assert(g.ambiciosa);
 assert(!T.goalInfo(mk({metaGrado:{boulder:'V7',fecha:'2027-03-01'}}),'boulder',D(START)).ambiciosa);
 assert.strictEqual(J(T.goalInfo(mk(Object.assign({metaGrado:{boulder:'V3'}},LV.principiante)),'boulder').meses),J([4,6]));
 /* grado actual = última revisión */
 assert.strictEqual(T.goalInfo(mk({metaGrado:{boulder:'V7'},revisiones:[{fecha:START,boulder:'V6'}]}),'boulder').diff,1);
 assert(/prioriza encadenar V4 y V3/.test(T.goalNote(mk({metaGrado:{boulder:'V6'}}),'tecnica')));
 assert(/proyectos sugeridos: 5\.11b/.test(T.goalNote(mk({metaGrado:{roca:'5.11c'}}),'roca')));
 assert.strictEqual(T.goalNote(mk({metaGrado:{boulder:'V6'},encadenes:[].concat(e('V4',4),e('V3',8))}),'tecnica'),'');
 const am=mk({metaGrado:{boulder:'V6'}});assert(sess(am,2).some(s=>s.e.k==='tecnica'&&/prioriza encadenar/.test(J(s.c.secs))));
 assert.strictEqual(T.addEncadene(am,{grado:'boulder:V4',fecha:START,nombre:'x',estilo:'vista'}).encadenes.length,1);
 assert.strictEqual(T.addEncadene(am,{grado:'',fecha:START}),null);
 console.log('(e) OK pirámide, ritmo y sugerencias');}

/* (f) movimientos: etapas, contadores e inserción */
{let a=mk({metasMov:['talon']});
 assert.strictEqual(T.movStage(a,'talon'),1);
 for(let i=0;i<5;i++)a=T.normAthlete(T.movAdd(a,'talon',1));
 assert.strictEqual(T.movCount(a,'talon'),5);assert(/5 de 5/.test(T.movCriterio(a,'talon')));
 a=T.normAthlete(T.movSetStage(a,'talon',2));assert.strictEqual(T.movStage(a,'talon'),2);assert.strictEqual(T.movCount(a,'talon'),0);
 assert.strictEqual(T.movCount(T.normAthlete(T.movAdd(a,'talon',-3)),'talon'),0);
 assert.strictEqual(T.MOVS.length,12);assert(T.MOVS.every(m=>m.k.length>=2&&m.k.length<=3&&m.drill));
 const ins=(o,i)=>{const x=mk(o);return{x,s:sess(x,i||1).filter(s=>s.w.i===(i?i-1:0))};};
 for(const et of [1,2,3]){
  const {s}=ins({metasMov:['talon'],movEtapas:{talon:et}});
  const m=s.filter(q=>q.e.mov);assert(m.length>=1&&m.length<=2,'sesiones '+m.length);
  const c=m[0].c,sec=c.secs.find(q=>/^Movimiento: Gancho de talón/.test(q.h));assert(sec&&sec.ej[0].mov==='talon');
  assert.strictEqual(sec.ej[0].bloque.max,et===1?3:4);
  assert(new RegExp(et===1?'2 grados por debajo de tu máximo \\(V3\\)':et===2?'1 grado por debajo de tu máximo \\(V4\\)':'a tu grado máximo \\(V5\\)').test(J(sec)),J(sec));
  assert(c.secs.indexOf(sec)>c.secs.findIndex(q=>q.h==='Calentamiento'));
 }
 /* no suma tiempo y reduce volumen genérico */
 {const {s}=ins({metasMov:['talon','romos']});const m=s.filter(q=>q.e.mov);const plain=sess(mk({}),1);
  m.forEach(q=>assert.strictEqual(q.c.min,plain.find(z=>z.d===q.d).c.min));
  assert.strictEqual(m.flatMap(q=>q.e.mov).sort().join(),'romos,talon');}
 assert(!ins({metasMov:['talon'],lesAct:{rodilla:'limita'}}).s.some(q=>q.e.mov));
 assert(T.movNoApto(mk({foco:'boulder'}),'caida'));assert(!T.movNoApto(mk({foco:'roca'}),'caida'));
 {const {s}=ins({metasMov:['caida'],foco:'roca',freq:'8'});const m=s.filter(q=>q.e.mov);assert(m.length&&m.every(q=>q.e.k==='roca'||q.e.k==='tecnica'));assert(/asegurador experimentado/.test(J(m[0].c.secs)));}
 /* sin muro: solo visualización y drills */
 {const x=mk({metasMov:['dinamico'],paradas:[sm(0,7)]}),s=sess(x,1);assert(!s.some(q=>q.e.mov));assert(/Sin muro: Dinámico/.test(J(s.find(q=>q.e.k==='sm_c').c.secs)));}
 assert.strictEqual(T.movSugeridos(mk({dinamicos:'baja'}))[0].id,'dinamico');
 console.log('(f) OK movimientos');}

/* (g) novedades v7, CSV y vistas */
{assert.strictEqual(T.VERSION_CAMBIOS,9);
 const p=mk({cambiosVistos:6});assert.strictEqual(J(T.pendingNews(p).map(x=>x.v)),'[7,8,9]');
 const h=T.newsHtml(p);assert(/Modo sin muro para vacaciones/.test(h)&&/data-act="smgo"/.test(h)&&/Mis metas/.test(h)&&/data-to="metas"/.test(h));
 assert.strictEqual(T.newsHtml(mk({cambiosVistos:9})),'');
 const a=mk({metaGrado:{boulder:'V7',roca:'5.12a'},encadenes:[{fecha:START,tipo:'boulder',grado:'V6'}]});
 const csv=T.csvAthletes([a,mk({})]).split('\n');
 const full=T.csvAthletes([mk({})]).split('\n'),old=[full[0].replace(/,meta_grado_boulder,meta_grado_roca,encadenes_total$/,''),full[1].replace(/,,,0$/,'')];
 golden.same('s19-csv',old.join('\n'));
 assert(csv[0].startsWith(old[0]+','));assert.strictEqual(csv[0].slice(old[0].length),',meta_grado_boulder,meta_grado_roca,encadenes_total');
 assert(csv[1].endsWith(',V7,5.12a,1'));assert(csv[2].endsWith(',,,0'));assert.strictEqual(csv[2],old[1]+',,,0');
 T.setData([a],[]);
 const card=T.misMetasCard(a);assert(/pirámide 0 de 15/.test(card)&&/La fuerza de dedos sigue siendo la prioridad/.test(card));
 const v=T.viewMetas();assert(/1\. Grado objetivo/.test(v)&&/id="fmetasf"/.test(v)&&/3\. Movimientos/.test(v)&&/id="pir-boulder"/.test(v));
 console.log('(g) OK novedades v7, CSV y vistas');}
