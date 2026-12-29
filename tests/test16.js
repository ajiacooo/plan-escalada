const vm=require('vm'),fs=require('fs'),assert=require('assert');assert.deepStrictEqual=(x,y,m)=>assert.strictEqual(JSON.stringify(x),JSON.stringify(y),m);
let code=require('./load').code();
const k=code.lastIndexOf('}');
code=code.slice(0,k)+'\nObject.assign(globalThis.T,{normExtras,csvAthletes2:csvAthletes,reglaTxt,reglaViva,lastLoad,suggestLoad,loadHint,normLog,logToRow,rowToLog,athleteToRow,rowToAthlete,csvLogs,adherence,dayStatus,doneDates,trainSummary,trainLog,trainSteps,trainItems,pendingNews,newsHtml,VERSION_CAMBIOS,dayCell,recentWeeks,todayHtml,viewPlan,viewTrain,S,setData:(a,l)=>{S.sel=a[0]&&a[0].id;athletes=a;logs=l;mode="local";}});\n}';
const store={};
const ctx={document:{addEventListener(){},getElementById(){return null;},activeElement:null},window:{addEventListener(){},scrollTo(){}},location:{hash:''},localStorage:{getItem(k){return store[k]||null;},setItem(k,v){store[k]=v;},removeItem(k){delete store[k];}},navigator:{},crypto:{randomUUID:()=>'x'},console,setTimeout,clearTimeout,setInterval,clearInterval,Date,Math,JSON,Promise};
ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(code,ctx);const T=ctx.T;
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return fd(d);};
const START='2026-01-05';
const base={id:'a',nombre:'T',peso:60,anios:4,boulder:'V5',roca:'5.11a',foco:'boulder',dias:[0,1,2,3,4],freq:'nunca',inicio:START,hang:'si',quierePesas:'si',pesasAcceso:'gimnasio',test:10};
const mk=o=>T.normAthlete(Object.assign({},base,o));
const plan=(a,n,from)=>T.generatePlan(a,n||16,false,{from:from||0,today:D(START)});
const mov=w=>w.days.filter(e=>e.k==='yoga'||e.movBlock).length;
/* (a) */
assert.strictEqual(mk({}).quiereYoga,true);assert.strictEqual(mk({quiereYoga:''}).quiereYoga,true);
assert.strictEqual(mk({quiereYoga:'no'}).quiereYoga,false);assert.strictEqual(mk({quiereYoga:false}).quiereYoga,false);
assert(plan(mk({})).weeks.every(w=>mov(w)>=1));assert(plan(mk({quiereYoga:'no'})).weeks.every(w=>mov(w)===0));
assert.strictEqual(T.rowToAthlete({id:'r',nombre:'R',data:{}}).quiereYoga,true);
console.log('(a) OK sin campo → movilidad; «no» → nada');
/* (b)(c) barrido */
{let weeks=0,blocks=0,two=0;const ex={};
 for(const flex of ['baja','media','alta'])for(const freq of ['nunca','15','8'])for(const rocaDias of [[5],[5,6],[4,5,6],[3,4,5,6]])for(const lv of [['V1','5.9'],['V5','5.11a'],['V10','5.13b']])for(const extra of [{},{dias:[0,2,4]},{quierePesas:'no',pesasAcceso:'no'},{evento:'2026-03-15'},{meses:[2]},{bloqueos:[{ini:'2026-01-12',fin:'2026-01-16'}]},{lesAct:{dedos:'limita'}}]){
  const a=mk(Object.assign({flex,freq,rocaDias,boulder:lv[0],roca:lv[1]},extra));
  plan(a,20).weeks.forEach(w=>{if(w.type==='parada')return;weeks++;
   const want=w.type==='exam'?1:flex==='baja'?2:1;
   const avail=w.days.filter(e=>e.k!=='descanso'&&e.k!=='parada').length+0;
   assert(mov(w)>=Math.min(want,avail),JSON.stringify([flex,freq,rocaDias,extra,w.i,w.days.map(e=>e.k+(e.movBlock?'+m':''))]));
   assert(!w.warns.some(x=>/No cabe el día de yoga/.test(x)));
   const bl=w.days.map((e,d)=>[e,d]).filter(x=>x[0].movBlock);
   if(!bl.length)return;blocks++;if(bl.length===2)two++;
   bl.forEach(([e,d])=>{assert(w.notes.some(n=>/^Movilidad dentro de la sesión «.+» .*porque no había día libre/.test(n)),w.notes);
    const c=T.content(e,w,a,w.lvl.lvl),sec=c.secs.find(s=>s.h==='Movilidad corta');assert(sec&&sec===c.secs[c.secs.length-1]);assert.strictEqual(sec.ej.length,6);
    assert(sec.ej.every(x=>x.series>=1&&(x.reps||x.seg>0)));
    if(!ex[e.k])ex[e.k]={flex,freq,rocaDias,extra,i:w.i,days:w.days.map(e=>e.k+(e.movBlock?'+m':''))};});
  });
 }
 assert(blocks>0&&two>0);console.log('(b)(c) OK semanas',weeks,'con bloque',blocks,'con dos bloques',two,'tipos',Object.keys(ex).join(','));
 let found=null;for(const rd of [[5,6],[4,5,6],[3,4,5,6]]){for(const flex of ['media','baja']){const w=plan(mk({freq:'8',rocaDias:rd,flex}),30).weeks.find(w=>w.days.some(e=>e.movBlock)&&w.days.some(e=>e.k==='pesas'));if(w&&!found)found={rd,flex,i:w.i,d:w.days.map(e=>e.k+(e.movBlock?'+mov':'')).join(' ')};}}console.log('    ejemplo 5 días + pesas sin día libre:',JSON.stringify(found));
}
/* bloque va en la sesión más ligera */
{const a=mk({flex:'media',freq:'8',rocaDias:[5,6]});plan(a,30).weeks.forEach(w=>{const d=w.days.findIndex(e=>e.movBlock);if(d<0||!['tecnica','fuerza','resistencia','potres','aerobica','descarga','puesta'].includes(w.days[d].k))return;
  const cand=w.days.filter(e=>['tecnica','fuerza','resistencia','potres','aerobica','descarga','puesta'].includes(e.k)&&!e.test);
  const P={fuerza:0,puesta:0,resistencia:1,potres:1,descarga:1,tecnica:2,aerobica:3},pr=e=>P[e.k]+(e.m?3:0)+(e.lite?1:0);
  assert(pr(w.days[d])===Math.max(...cand.map(pr)));});console.log('    OK se elige la más ligera');}
/* (d) extras */
{const a=mk({dias:[0,2,4],quierePesas:'no'});const w0=plan(a,1).weeks[0];
 const rest=w0.days.map((e,d)=>e.k==='descanso'?d:-1).filter(d=>d>=0);assert(rest.length>=2);
 const date=add(START,rest[0]),b=mk({dias:[0,2,4],quierePesas:'no',extras:[{fecha:date,k:'yoga'},{fecha:date},{fecha:'x'}]});
 assert.strictEqual(b.extras.length,1);
 const w=plan(b,1).weeks[0],e=w.days[rest[0]];assert(e.k==='yoga'&&e.extra&&e.soft);
 const c=T.content(e,w,b,w.lvl.lvl);assert.strictEqual(c.name,'Movilidad suave');assert.strictEqual(c.min,30);assert(c.secs.flatMap(s=>s.ej).length>=6);
 assert(T.dayCell(b,w0,w0.days[rest[0]],rest[0],new Set(),START).includes('Añadir movilidad este día'));
 assert(T.dayCell(b,w,e,rest[0],new Set(),START).includes('data-act="movdel"'));
 assert.deepStrictEqual(T.rowToAthlete(JSON.parse(JSON.stringify(T.athleteToRow(b)))).extras,b.extras);
 /* adherencia solo si se hace */
 const td=add(START,7),n=(x,logs)=>T.adherence(x,plan(x,1).weeks,logs,td).semana;
 assert.strictEqual(n(b,[]).plan,n(a,[]).plan);
 const done=n(b,[{athleteId:'a',fecha:date,tipo:'yoga'}]);assert.strictEqual(done.plan,n(a,[]).plan+1);assert.strictEqual(done.hechas,1);
 assert.strictEqual(T.dayStatus(b,e,date,new Set(),td),'');
 /* quitar */
 const q=mk({dias:[0,2,4],quierePesas:'no',extras:[]});assert.strictEqual(plan(q,1).weeks[0].days[rest[0]].k,'descanso');
 /* único descanso */
 let O=null,wf=null;
 for(const rd of [[5,6],[4,5,6],[3,4,5,6],[2,3,4,5,6]])for(const dias of [[0,1,2,3],[0,1,2],[0,1,2,3,4]]){if(wf)break;const o={quiereYoga:'no',freq:'8',rocaDias:rd,dias};const w=plan(mk(o),8).weeks.find(w=>w.days.filter(e=>e.k==='descanso').length===1);if(w){O=o;wf=w;}}
 assert(wf,'semana con un descanso');
 const d=wf.days.findIndex(e=>e.k==='descanso'),g=mk({...O,extras:[{fecha:add(START,wf.i*7+d)}]});
 const wg=plan(g,8).weeks[wf.i];assert(wg.days[d].extra&&wg.days[d].unico&&wg.warns.some(x=>/30-40 min/.test(x)));
 assert(T.content(wg.days[d],wg,g,wg.lvl.lvl).secs.some(s=>s.notas.some(x=>/30-40 min/.test(x))));
 console.log('(d) OK añadir/quitar, persistencia, adherencia, único descanso');}
/* (e) */
{assert.strictEqual(T.VERSION_CAMBIOS,9);
 const p=mk({cambiosVistos:3,quiereYoga:'no'});assert.deepStrictEqual(T.pendingNews(p).map(n=>n.v),[4,5,6,7,8,9]);
 assert(T.newsHtml(p).includes('data-act="movon"'));assert(!T.newsHtml(mk({cambiosVistos:3})).includes('movon'));
 assert(/act==='movon'.*quiereYoga:true/.test(code));
 console.log('(e) OK v4 y botón Activar movilidad');}
console.log('TEST16 OK');
