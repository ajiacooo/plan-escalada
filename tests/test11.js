const vm=require('vm'),fs=require('fs'),assert=require('assert');assert.deepStrictEqual=(x,y)=>assert.strictEqual(JSON.stringify(x),JSON.stringify(y));
function load(f){
 const ctx={document:{addEventListener(){},getElementById(){return null;},activeElement:null},window:{addEventListener(){},scrollTo(){}},location:{hash:''},localStorage:{getItem(){return null;},setItem(){}},navigator:{},crypto:{randomUUID:()=>'x'},console,setTimeout,clearTimeout,Date,Math,JSON,Promise};
 ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(f,ctx);return ctx.T;}
const L=require('./load'),golden=require('./golden');
const T=load(L.code());
const base={id:'a',nombre:'T',peso:58,anios:4,boulder:'V5',roca:'5.11a',foco:'ambos',dias:[0,1,2,3,4],freq:'15',inicio:'2026-01-05',hang:'si',quierePesas:'si',pesasAcceso:'gimnasio',quiereYoga:'si',test:10};
const GYM=['fuerza','resistencia','potres','tecnica','aerobica','descarga','puesta','corta_fuerza','corta_libre'];
const mk=o=>T.normAthlete(Object.assign({},base,o));
const hasRoca=w=>w.days.some(e=>e.k==='roca');
const ks=w=>w.days.map(e=>e.k).join(',');
// (a) Sáb+Dom cada 15 días
{let n=0;for(const meso of [{foco:'ambos'},{foco:'boulder'},{foco:'roca',freq:'8'},{freq:'8'}]){
 const a=mk(Object.assign({rocaDias:[5,6],dias:[0,1,2,3,4,5,6]},meso));const p=T.generatePlan(a,16);
 p.weeks.forEach((w,i)=>{if(!hasRoca(w))return;n++;
  const g=w.days.filter(e=>GYM.includes(e.k)).length;assert(g<=2,'gym '+g+' '+ks(w));
  assert(w.days[4].k==='descanso'||(w.days[4].k==='yoga'&&w.days[4].soft),'viernes '+ks(w));
  assert.strictEqual(w.days[5].k,'roca');assert.strictEqual(w.days[6].k,'roca');
  const nx=p.weeks[i+1];if(nx){assert(!['fuerza','pesas'].includes(nx.days[0].k),'lunes '+nx.days[0].k);}
 });}
 console.log('(a) OK semanas con roca:',n);}
// (b) Vie–Dom
{let n=0,nf=0;for(const o of [{foco:'ambos'},{foco:'boulder',freq:'8'},{freq:'8',dias:[0,1,2,3,4,5,6]},{freq:'8',dias:[1,2,3,5]}]){
 const a=mk(Object.assign({rocaDias:[4,5,6],dias:[0,1,2,3,5,6]},o));const p=T.generatePlan(a,16);
 p.weeks.forEach(w=>{if(!hasRoca(w))return;n++;
  const g=w.days.filter(e=>GYM.includes(e.k)).length;assert(g<=1,'gym '+g+' '+ks(w));
  w.days.forEach((e,d)=>{if(e.k==='fuerza'){nf++;assert(d<=2,'fuerza antes de 48h: día '+d+' '+ks(w));}});
  assert(w.days[3].k==='descanso'||(w.days[3].k==='yoga'&&w.days[3].soft));});}
 assert(nf>0);console.log('(b) OK semanas',n,'fuerzas',nf);}
// (c) Sáb–Lun
{const a=mk({rocaDias:[5,6,0],freq:'8',dias:[0,1,2,3,4,5,6]});const p=T.generatePlan(a,16);let n=0;
 p.weeks.forEach((w,i)=>{if(i===0)return;const m=w.days[0];if(m.k==='roca'){n++;assert.strictEqual(m.n,3);assert.strictEqual(m.total,3);assert.strictEqual(w.days[1].k!=='fuerza',true,'martes');assert.notStrictEqual(w.days[1].k,'pesas');}});
 const w0=p.weeks[0];assert.strictEqual(w0.days[5].n,1);assert.strictEqual(w0.days[6].n,2);assert.strictEqual(p.weeks[1].days[0].n,3);
 assert(T.content(p.weeks[1].days[0],p.weeks[1],a,'intermedio').secs.some(s=>/volumen suave/i.test(s.h)));
 assert(/día 3\/3/.test(T.nameOf(p.weeks[1].days[0])));
 console.log('(c) OK lunes roca día 3:',n);}
// (d) planificada en exámenes
{const a=mk({freq:'nunca',meses:[2],dias:[0,1,2,3,4,5,6],salidas:[{ini:'2026-02-09',fin:'2026-02-11',lugar:'Potrero',obj:'proyecto'}]});
 const p=T.generatePlan(a,16);const w=p.weeks.find(w=>w.exam&&hasRoca(w));assert(w,'semana de exámenes con roca');
 assert(w.warns.some(x=>/exámenes/.test(x)),w.warns);assert.strictEqual(w.days[0].lugar,'Potrero');assert.strictEqual(w.days[0].n,1);
 const g=w.days.filter(e=>GYM.includes(e.k)).length;assert(g<=1);
 // y en descarga
 const a2=mk({freq:'nunca',salidas:[{ini:'2026-02-14',fin:'2026-02-15',lugar:'X',obj:'volumen'}],dias:[0,1,2,3,4]});const p2=T.generatePlan(a2,16);
 const wd=p2.weeks.find(w=>hasRoca(w));assert(wd.deload&&wd.warns.some(x=>/descarga/.test(x))||!wd.deload);
 console.log('(d) OK',w.warns[0]);}
// (e) planificada reemplaza patrón
{const a=mk({freq:'8',rocaDias:[5],dias:[0,1,2,3,4],salidas:[{ini:'2026-01-14',fin:'2026-01-15',lugar:'Margalef',obj:'proyecto'}]});
 const p=T.generatePlan(a,16);const w=p.weeks[1];// semana 12-18 ene
 assert.strictEqual(w.days[5].k!=='roca',true,'patrón no debe estar '+ks(w));assert.strictEqual(w.days[2].k,'roca');assert.strictEqual(w.days[3].k,'roca');assert.strictEqual(w.days[2].lugar,'Margalef');
 assert.strictEqual(p.weeks[2].days[5].k,'roca');assert.strictEqual(p.weeks[0].days[5].k,'roca');
 console.log('(e) OK',ks(w));}
// (f) no consecutivos
{const a=mk({freq:'8',rocaDias:[1,5]});const p=T.generatePlan(a,16);assert(p.warns.length&&/no son consecutivos/.test(p.warns[0]));
 assert(p.weeks.some(w=>hasRoca(w)&&w.warns.some(x=>/no son consecutivos/.test(x))));
 assert.strictEqual(T.rocaAviso([5,6]),'');assert.strictEqual(T.rocaAviso([6,0]),'');assert.strictEqual(T.rocaAviso([5,6,0]),'');assert(T.rocaAviso([4,6]));assert(T.rocaAviso([5,0]));
 console.log('(f) OK:',p.warns[0]);}
// (g) perfil antiguo: campos por defecto; sin roca el plan es idéntico al anterior (con roca de 1 día cambia por la sección 12)
{let n=0,diff=[],nr=0;
 for(const diaRoca of [5,6,undefined])for(const freq of ['8','15','nunca'])for(const foco of ['ambos','boulder','roca'])for(const dias of [[0,2,4,5],[0,1,2,3,4],[1,3,5],[0,1,2,3,4,5,6]])for(const pesas of ['si','no'])for(const lvl of [{boulder:'V2',roca:'5.10a'},{boulder:'V5',roca:'5.11a'},{boulder:'V9',roca:'5.13b'}]){
  const raw=Object.assign({},base,lvl,{freq,foco,dias,quierePesas:pesas,quiereYoga:'si',lesion:undefined});if(diaRoca!==undefined)raw.diaRoca=diaRoca;
  const an=T.normAthlete(raw);
  assert.deepStrictEqual(an.rocaDias,[diaRoca===undefined?5:diaRoca]);assert.deepStrictEqual(an.salidas,[]);assert.deepStrictEqual(an.paradas,[]);assert.deepStrictEqual(an.revisiones,[]);
  const pn=T.generatePlan(an,16);n++;
  const sig=p=>JSON.stringify(p.weeks.map(w=>[w.label,w.warns,w.days.map(e=>[e.k,e.m,e.lite,e.sub,e.tranq,e.light,e.soft,e.short,e.eve,e.prehab])]));
  if(freq==='nunca'){nr++;golden.same('s12-'+n,sig(pn));}
 }
 console.log('(g) casos',n,'sin roca comparados',nr,'diferencias',diff.length);if(diff.length)console.log(JSON.stringify(diff.slice(0,5)));
 assert.strictEqual(diff.length,0);}
// (h) contenido días
{const a=mk({freq:'8',rocaDias:[4,5,6,0],dias:[0,1,2,3,4,5,6]});const p=T.generatePlan(a,16);const w=p.weeks[1];
 const txt=d=>JSON.stringify(T.content(w.days[d],w,a,'intermedio').secs);
 assert(/Día 1: 3-4 pegues al proyecto/.test(txt(4)));assert(/Día 2: vías de volumen o a vista 1-2 grados.*máximo 2 pegues/.test(txt(5)));
 assert(/Día 3: volumen suave y técnica.*dolor de dedos o codo/.test(txt(6)));assert(/Día 4: volumen suave/.test(JSON.stringify(T.content(p.weeks[2].days[0],p.weeks[2],a,'intermedio').secs)));
 const av=mk({freq:'8',rocaDias:[5,6],salidas:[{ini:'2026-01-17',fin:'2026-01-19',lugar:'Rodellar',obj:'volumen'},{ini:'2026-01-24',fin:'2026-01-25',lugar:'Siurana',obj:'proyecto'}]});
 const pv=T.generatePlan(av,16),wv=pv.weeks[1];
 [5,6].forEach(d=>{const t=JSON.stringify(T.content(wv.days[d],wv,av,'x').secs);assert(/Volumen/.test(t)&&!/pegues al proyecto/.test(t),t);assert(/Rodellar/.test(t));});
 assert.strictEqual(pv.weeks[2].days[0].k,'roca');
 const w3=pv.weeks[2];assert(/Proyecto/.test(JSON.stringify(T.content(w3.days[5],w3,av,'x').secs)));
 // 1 día igual que antes
 const a1=mk({freq:'8',dias:[0,2,5]});const p1=T.generatePlan(a1,16);const t1=JSON.stringify(T.content(p1.weeks[1].days[5],p1.weeks[1],a1,'x').secs);assert(/3-4 pegues al proyecto con 20-30 min/.test(t1));
 // dedos restringidos
 const ar=mk({freq:'8',rocaDias:[5,6],lesAct:{dedos:'limita'}});const pr=T.generatePlan(ar,16);const wr=pr.weeks[1];assert(/arqueo cerrado/.test(JSON.stringify(T.content(wr.days[5],wr,ar,'x').secs)));
 // escape
 const ae=mk({salidas:[{ini:'2026-01-17',fin:'2026-01-18',lugar:'<img src=x onerror=1>',obj:'proyecto'}]});const pe=T.generatePlan(ae,16);
 const html=T.blockHtml(pe.weeks[1].days[5],5);assert(!/<img/.test(html)&&/&lt;img/.test(html),html);
 console.log('(h) OK');}
// normalización
{const a=T.normAthlete({rocaDias:[6,5,5,9],salidas:[{ini:'2026-02-03',fin:'2026-02-01'},{ini:'2026-02-03',fin:'2026-02-04',obj:'x',lugar:'L'}]});assert.deepStrictEqual(a.rocaDias,[5,6]);assert.strictEqual(a.salidas.length,1);assert.strictEqual(a.salidas[0].obj,'proyecto');
 const f=T.athleteToForm(a);assert.deepStrictEqual(f.rocaDias,[5,6]);assert.strictEqual(T.normAthlete({}).rocaDias[0],5);
 assert.deepStrictEqual(T.normAthlete(JSON.parse(JSON.stringify(a))),a);console.log('norm OK');}
