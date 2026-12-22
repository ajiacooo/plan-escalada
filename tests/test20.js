/* Sección 20: asistente y errores junto al campo, días antes de empezar, límite de intentos, campo trampa,
   errores sin detalles internos, copia de seguridad, escapado, CSP/SRI y sin claves secretas. */
const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('assert');
const L=require('./load'),H=require('./harness');
const J=JSON.stringify,eq=(a,b,m)=>assert.strictEqual(J(a),J(b),m);
const NAMES='S,normAthlete,normLog,generatePlan,content,esperaAuth,anotarIntento,errMsg,authMsg,userError,backupData,parseBackup,uuidData,profileError,isUuid,fd,addDays,pd';
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return fd(d);};
const START='2026-01-05';   /* lunes */

async function main(){
const base0=await H.boot({names:NAMES}),T=base0.T;
const mk=o=>T.normAthlete(Object.assign({id:'a1',nombre:'T',peso:60,anios:4,boulder:'V5',roca:'5.11a',foco:'ambos',dias:[0,1,2,3,4],freq:'nunca',inicio:START,hang:'si',test:10},o));

/* ---- U4: antes de la fecha de inicio no hay sesión; el test va a la primera escalada ---- */
{const CLIMB=['tecnica','fuerza','resistencia','potres','aerobica'];let n=0;
 for(let off=0;off<7;off++)for(const o of [{},{dias:[0,2,4],freq:'8',rocaDias:[5,6]},{freq:'8',rocaDias:[1],boulder:'V1',roca:'5.9'},{lesAct:{codo:'leve'},extras:[{fecha:START,k:'pesas'},{fecha:START,k:'yoga'}],quiereYoga:'si'},{paradas:[{ini:START,fin:add(START,0),motivo:'viaje',tipo:'sinmuro',equipo:['tabla'],lugar:'casa'}]},{metasMov:['talon'],metasFuerza:true,metas:['tr','up']}]){
  const inicio=add(START,off),a=mk(Object.assign({},o,{inicio:inicio}));
  const ws=T.generatePlan(a,6,false,{today:D(inicio)}).weeks,w=ws[0];n++;
  for(let d=0;d<off;d++)eq(w.days[d],{k:'descanso',pre:true},'día previo '+d+' inicio +'+off+' '+J(o));
  assert(w.days.slice(off).every(e=>!e.pre));assert(ws.slice(1).every(x=>x.days.every(e=>!e.pre)));
  const tests=[];ws.slice(0,2).forEach((x,wi)=>x.days.forEach((e,d)=>{if(e.test)tests.push([wi,d]);}));
  if(off&&w.type==='train'){
   const first=w.days.findIndex((e,d)=>d>=off&&CLIMB.indexOf(e.k)>=0);
   if(first>=0){eq(tests[0],[0,first],'test en la primera escalada, inicio +'+off+' '+J(o));}
   else assert(!tests.length||tests[0][0]===1,'test pasa a la semana 2');
  }else if(w.type==='train')assert(tests.length&&tests[0][0]===0);
  assert(!w.warns.some(x=>/Faltan días disponibles/.test(x))||!off);
 }
 const a=mk({inicio:add(START,2)}),w=T.generatePlan(a,1,false,{today:D(START)}).weeks[0];
 assert(w.days.some(e=>e.test),'hay test la primera semana');
 console.log('U4 OK',n,'combinaciones');}
/* la semana en pantalla: «Antes de empezar», y sin «No puedo este día» en días pasados */
{const now=new Date(),mon=new Date(now.getFullYear(),now.getMonth(),now.getDate()-((now.getDay()+6)%7)),dow=(now.getDay()+6)%7;
 const paint=async inicio=>{const app=await H.boot({store:{ayudaVista:'1',ep_athletes:J([mk({inicio:inicio,dias:[0,1,2,3,4,5,6]})])}});await app.go('plan');const h=app.html();return h.slice(h.indexOf('class="week"'),h.indexOf('data-key="diag"'));};
 let week=await paint(fd(mon));
 const past=week.match(/data-act="block" data-date="([^"]+)"/g)||[];
 assert(past.every(x=>x.slice(-11,-1)>=fd(now)),'no se bloquean días pasados');
 week=await paint(add(fd(mon),6));
 assert.strictEqual((week.match(/Antes de empezar/g)||[]).length,6);
 assert(!/data-act="(movadd|fortadd|block)" data-date="([^"]+)"/.test(week.split('Antes de empezar').slice(0,6).join('')));
 console.log('U4 pantalla OK (hoy es día',dow,')');}

/* ---- U1/U2: asistente y errores junto al campo ---- */
{const app=await H.boot({store:{ayudaVista:'1'}});
 await app.click('new');await app.go('perfil');
 assert(/Paso 1 de 4/.test(app.html()));assert(!/Crear mi plan/.test(app.html()),'no se crea desde el paso 1');
 assert(!/id="f-sal-ini|data-act="saladd"|data-act="paradd"|id="f-mes-1"|id="f-h-mental"|id="f-test"|id="f-dominadas"/.test(app.html()),'lo avanzado no va al crear');
 await app.click('wiznext');
 assert.strictEqual(app.errors().slice(-1)[0].field,'f-nombre');assert.strictEqual(app.T.S.draft.perfil.paso,1);
 await app.type('f-nombre','Nora','fperfil');await app.click('wiznext');
 assert.strictEqual(app.errors().slice(-1)[0].field,'f-peso');
 await app.type('f-peso','58','fperfil');await app.click('wiznext');
 assert.strictEqual(app.T.S.draft.perfil.paso,2);assert(/Crear mi plan/.test(app.html()));
 await app.type('f-rd-5',false,'fperfil');await app.type('f-freq','8','fperfil');await app.submit('fperfil');
 assert.strictEqual(app.errors().slice(-1)[0].field,'f-rd-0');assert(!app.store.ep_athletes);
 await app.type('f-rd-6',true,'fperfil');await app.submit('fperfil');
 const s=JSON.parse(app.store.ep_athletes);assert.strictEqual(s[0].nombre,'Nora');eq(s[0].rocaDias,[6]);
 assert.strictEqual(app.location.hash,'#plan');
 /* salir del asistente por la navegación no deja la app sin deportista */
 await app.click('new');await app.go('perfil');await app.go('plan');
 assert(!/Crea el primer perfil/.test(app.html()));
 /* edición: secciones plegables, abiertas solo con datos */
 await app.go('perfil');const h=app.html();
 assert(/data-key="p-paradas"(?! open)/.test(h)&&/data-key="p-salidas"(?! open)/.test(h)&&/data-key="p-test"(?! open)/.test(h));
 console.log('asistente OK');}
{const v={nombre:'x',peso:'60',freq:'nunca',rocaDias:[],salidas:[],paradas:[],bloqueos:[{ini:'2026-02-02',fin:'2026-02-20'}],inicio:START,evento:'',horst:{mental:'',tecnica:'',fisica:''}};
 assert.strictEqual(T.profileError(v).id,'f-blq-fin-0');assert.strictEqual(T.profileError(v,1),null);}

/* ---- primera vez ---- */
{const app=await H.boot();assert(/Cómo funciona/.test(app.html())&&/Crea tu perfil/.test(app.html()));
 await app.click('ayudaok');assert.strictEqual(app.store.ayudaVista,'1');assert(/Crea el primer perfil/.test(app.html()));
 await app.click('ayuda');assert(/Mira|mira/.test(app.html()));
 const again=await H.boot({store:app.store});assert(!/Crea tu perfil<\/h3>/.test(again.html()));
 console.log('primera vez OK');}

/* ---- S4: límite de intentos ---- */
{let v={},t=1e9;const fail=()=>{v=T.anotarIntento(v,'signin',t);};
 for(let i=0;i<4;i++)fail();assert.strictEqual(T.esperaAuth(v,'signin',t),0);
 fail();assert.strictEqual(T.esperaAuth(v,'signin',t),60000);
 const waits=[];
 for(let k=0;k<6;k++){t+=T.esperaAuth(v,'signin',t)+1;for(let i=0;i<5;i++)fail();waits.push(T.esperaAuth(v,'signin',t)/60000);}
 eq(waits,[2,4,8,15,15,15]);
 v={};for(let i=0;i<5;i++){v=T.anotarIntento(v,'signin',t);t+=4*60000;}assert.strictEqual(T.esperaAuth(v,'signin',t),0,'fuera de 15 min no cuenta');
 v={};t=5e9;for(let i=0;i<2;i++)v=T.anotarIntento(v,'reset',t+i);assert.strictEqual(T.esperaAuth(v,'reset',t+2),0);
 v=T.anotarIntento(v,'reset',t+2);assert.strictEqual(T.esperaAuth(v,'reset',t+1000),15*60000-1000);assert.strictEqual(T.esperaAuth(v,'reset',t+15*60000),0);
 console.log('S4 lógica OK');}
const fake=()=>{const calls=[];const rec=n=>async(...a)=>{calls.push([n,a]);return n==='signin'?{error:{message:'Invalid login credentials'}}:{data:{},error:null};};
 let listener;return{calls,emit:(e,s)=>listener(e,s),supabase:{createClient:()=>({from(){return{select(){return{order(){return{range:async()=>({data:[],error:null})};}};}};},auth:{onAuthStateChange(f){listener=f;},getSession:async()=>({data:{session:null}}),signInWithPassword:rec('signin'),signUp:rec('signup'),resetPasswordForEmail:rec('reset'),signOut:rec('signout'),updateUser:rec('update')}})}};};
const CFG={supabaseUrl:'https://x.supabase.co',supabaseAnonKey:'sb_publishable_x'};
{const f=fake(),app=await H.boot({config:CFG,supabase:f.supabase});
 assert(/Pedimos una cuenta/.test(app.html())&&/data-act="pwshow"/.test(app.html())&&/mínimo 8/.test(app.html()));
 await app.type('a-email','yo@ejemplo.test','fauth');await app.type('a-pw','abc1234','fauth');
 await app.click('authsignup');assert.strictEqual(f.calls.length,0,'7 caracteres no crean cuenta');assert(/al menos 8/.test(app.html()));
 await app.type('a-pw','clave-mala','fauth');
 for(let i=0;i<5;i++)await app.submit('fauth');
 assert.strictEqual(f.calls.filter(c=>c[0]==='signin').length,5);
 assert(/id="a-in" disabled>Espera [01]:[0-9]{2}</.test(app.html()),'botón bloqueado con cuenta regresiva');
 await app.submit('fauth');assert.strictEqual(f.calls.filter(c=>c[0]==='signin').length,5,'bloqueado no llama al servidor');
 assert(JSON.parse(app.store.ep_auth_intentos).signin.n===1);
 assert(!/options/.test(J(f.calls[0][1])),'sin captcha no se envían opciones nuevas');
 for(let i=0;i<4;i++)await app.click('authreset');
 assert.strictEqual(f.calls.filter(c=>c[0]==='reset').length,3,'máximo 3 recuperaciones');
 console.log('S4 pantalla OK');}
/* ---- S5: campo trampa y captcha ---- */
{const f=fake(),app=await H.boot({config:CFG,supabase:f.supabase});
 await app.type('a-email','bot@ejemplo.test','fauth');await app.type('a-pw','contrasena-larga','fauth');
 await app.type('a-hp','http://spam');await app.click('authsignup');
 assert(/Cuenta creada/.test(app.html()));
 await app.type('a-hp','x');await app.click('authreset');assert(/Si el correo tiene cuenta/.test(app.html()));
 assert.strictEqual(f.calls.length,0,'al bot no se le envía nada');
 console.log('honeypot OK');}
{const f=fake();let n=0;const turnstile={render(box,o){o.callback('token-'+(++n));return n;},remove(){}};
 const app=await H.boot({config:Object.assign({captchaSiteKey:'clave-de-sitio'},CFG),supabase:f.supabase,turnstile:turnstile});
 assert(/id="captcha"/.test(app.html()));
 await app.type('a-email','yo@ejemplo.test','fauth');await app.type('a-pw','contrasena-larga','fauth');
 await app.submit('fauth');await app.click('authsignup');await app.click('authreset');
 const tok=f.calls.map(c=>c[0]==='reset'?c[1][1].captchaToken:c[1][0].options.captchaToken);
 assert.strictEqual(f.calls.length,3);assert(tok.every(Boolean));assert.strictEqual(new Set(tok).size,3,'un token nuevo por intento');
 console.log('captcha OK');}

/* ---- S3: errores sin detalles internos ---- */
{const raw=['duplicate key value violates unique constraint "athletes_pkey"','relation "public.athletes" does not exist','column owner of table logs','TypeError: x is undefined at index.html:12','Database error saving new user'];
 for(const m of raw){
  for(const out of [T.errMsg({message:m}),T.errMsg(new Error(m),false),T.errMsg(m),T.authMsg({message:m})]){
   assert(!out.includes(m)&&!/public\.|schema|relation|constraint|TypeError|Database/.test(out),out);
   assert(/avisa al administrador del grupo/.test(out),out);
  }
 }
 assert(/internet/.test(T.errMsg(new Error('Failed to fetch'))));
 assert.strictEqual(T.errMsg(T.userError('Texto propio')),'Texto propio');
 /* en pantalla: un fallo al guardar no muestra el texto del servidor */
 const f=fake(),boom='new row violates check constraint "logs_rpe_check" SECRETO';
 const sb=f.supabase.createClient(),q={select(){return{order(){return{range:async()=>({data:null,error:{message:boom}})};}};}};
 const app=await H.boot({config:CFG,supabase:{createClient:()=>({from:()=>q,auth:sb.auth})},store:{ayudaVista:'1'}});
 f.emit('SIGNED_IN',{user:{id:'u1',email:'a@b.test'}});await app.settle();
 assert(/No se pudo cargar tus datos/.test(app.html()));assert(!/SECRETO|logs_rpe_check/.test(app.html()));
 /* cerrar sesión no deja borradores de la persona anterior */
 app.T.S.draft.registro={nota:'mi lesión privada'};app.T.S.draft.perfil={forId:'new',v:{}};
 f.emit('SIGNED_OUT',null);await app.settle();
 eq([app.T.S.draft.registro,app.T.S.draft.perfil,app.T.S.train],[null,null,null]);
 console.log('S3 OK y sesión limpia');}

/* ---- S6: copia de seguridad ida y vuelta ---- */
{const a=mk({notas:'n',paradas:[{ini:'2026-02-02',fin:'',motivo:'viaje',tipo:'sinmuro',equipo:['tabla'],lugar:'casa'}],encadenes:[{fecha:START,tipo:'boulder',grado:'V4'}],metasMov:['talon']}),b=mk({id:'b2',nombre:'Ñandú'});
 const logs=[T.normLog({id:'l1',athleteId:'a1',fecha:START,tipo:'fuerza',minutos:60,rpe:7,dolor:2,zona:'codo',nota:'bien'}),T.normLog({id:'l2',athleteId:'b2',fecha:START,tipo:'test',minutos:0,rpe:1,kg:12})];
 const text=J(T.backupData([a,b],logs,D(START)));
 const r=T.parseBackup('\uFEFF'+text,[],[]);
 eq(r.athletes,[a,b]);eq(r.logs,logs);eq([r.nuevosA,r.nuevosL,r.skipped],[2,2,0]);
 eq(T.parseBackup(text,[a],[logs[0]]).nuevosA,1);
 for(const bad of ['','hola','{}','[1]',J({app:'otra',athletes:[],logs:[]}),J({app:'plan-escalada',athletes:[],logs:[]})])assert.throws(()=>T.parseBackup(bad,[],[]));
 const evil=T.parseBackup(J({app:'plan-escalada',athletes:[{id:'"><img src=x>',nombre:'x'},{id:'ok',nombre:'y'}],logs:[{id:'z',athleteId:'nadie'}]}),[],[]);
 eq([evil.athletes.map(x=>x.id),evil.logs.length,evil.skipped],[['ok'],0,2]);
 const u=T.uuidData({athletes:[a],logs:[logs[0]]});assert(T.isUuid(u.athletes[0].id)&&u.logs[0].athleteId===u.athletes[0].id);
 /* en la app: añade o actualiza y no borra */
 const app=await H.boot({store:{ayudaVista:'1',ep_athletes:J([mk({id:'c3',nombre:'Ya estaba'}),mk({nombre:'viejo'})]),ep_logs:J([logs[1]])}});
 await app.go('copia');assert(/Descargar mis datos \(JSON\)/.test(app.html())&&/Restaurar desde archivo/.test(app.html()));
 app.T.S.restore=r;await app.go('copia');app.T.S.restore=r;await app.click('bkyes');
 const now=JSON.parse(app.store.ep_athletes);eq(now.map(x=>x.nombre).sort(),['T','Ya estaba','Ñandú']);assert.strictEqual(JSON.parse(app.store.ep_logs).length,2);
 /* recordatorio a los 30 días y en Claude sin descarga */
 app.store.ep_ultima_copia=add(fd(new Date()),-31);await app.go('plan');assert(/id="copia-aviso"/.test(app.html()));
 app.store.ep_ultima_copia=add(fd(new Date()),-30);await app.go('registro');await app.go('plan');assert(!/id="copia-aviso"/.test(app.html()));
 console.log('S6 OK');}

/* ---- S7: todo lo que escribe la persona se escapa ---- */
{const X='<img src=x onerror=alert(1)>',Q='"><img src=x onerror=alert(1)>';
 const today=fd(new Date()),mon=add(today,-((new Date().getDay()+6)%7));
 const a=mk({nombre:X,notas:X,lesDetalle:Q,inicio:mon,freq:'8',rocaDias:[5,6],salidas:[{ini:add(mon,4),fin:add(mon,6),lugar:Q}],bloqueos:[{ini:today,fin:today,motivo:Q}],
  proyectos:[{id:Q,fecha:mon,nombre:X}],encadenes:[{id:Q,fecha:mon,tipo:'boulder',grado:'V5',nombre:X}],metaGrado:{boulder:'V7'},metasAviso:X,metasFuerza:true,metas:['tr'],metasMov:['talon'],
  revisiones:[{fecha:mon,kg:1,nota:X}],dias:[0,1,2,3,4,5,6]});
 assert.strictEqual(a.nombre,X);
 const logs=[T.normLog({id:Q,athleteId:'a1',fecha:mon,tipo:Q,minutos:60,rpe:7,nota:X,zona:Q,ejecucion:{sesion:X,ej:[{id:Q,nombre:X,sets:[{kg:1,val:Q}]}],bloques:[{nombre:X}]}})];
 const app=await H.boot({store:{ayudaVista:'1',ep_athletes:J([a]),ep_logs:J(logs),['ep_sesion_activa_a1']:J({v:1,aid:'a1',nombre:X,date:today,secs:[{h:'x',notas:[],ej:[]}],done:{},blocks:{},cur:{},kg:{},end:{},step:0,phase:'run'})}});
 for(const view of ['plan','perfil','registro','tests','crono','metas','copia','mas','entrenar']){
  await app.go(view);assert(!/<img/i.test(app.html()),view+': '+app.html().slice(app.html().search(/<img/i)-120).slice(0,240));
  assert(app.html().length>200,view);
 }
 await app.go('plan');app.T.S.week=1;await app.go('plan');assert(!/<img/i.test(app.html()));
 assert(app.html().includes('&lt;img'));
 console.log('S7 OK');}

/* ---- S1, S2, S10 y secretos ---- */
{const html=L.html(),csp=html.split('\n').filter(x=>x.includes('Content-Security-Policy'));
 assert.strictEqual(csp.length,1);assert(csp[0].includes('<!-- CSP-GITHUB-PAGES -->'));
 for(const p of ["default-src 'self'","script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://challenges.cloudflare.com","style-src 'self' 'unsafe-inline' https://fonts.googleapis.com","font-src https://fonts.gstatic.com","img-src 'self' data:","connect-src 'self' https://*.supabase.co wss://*.supabase.co","frame-src https://challenges.cloudflare.com","base-uri 'none'","form-action 'self'","object-src 'none'",'upgrade-insecure-requests'])assert(csp[0].includes(p),p);
 assert(html.includes('<meta name="referrer" content="no-referrer">'));
 assert(html.includes("@supabase/supabase-js@2.121.0/dist/umd/supabase.js"));
 assert(html.includes("'sha384-8iyj9fdzaHyaEbnrpV+/XO7DfQDpyCLUCXjvf8ZUSCdo2V6Tl2aFEkgp+PKsaN+p'"));
 assert(/s\.integrity=sri;s\.crossOrigin='anonymous'/.test(html)&&/loadScript\(SB_LIB,SB_SRI\)/.test(html));
 assert(!/http:\/\//.test(html),'todo por https');
 assert(/revoke all on public\.athletes, public\.logs, public\.v_carga_semanal, public\.v_tests_dedos from anon;/.test(fs.readFileSync(path.join(L.ROOT,'supabase/schema.sql'),'utf8')));
 for(const f of ['index.html','config.js','config.example.js','.github/workflows/backup.yml','.github/workflows/tests.yml','supabase/schema.sql']){
  const s=fs.readFileSync(path.join(L.ROOT,f),'utf8');
  assert(!/sb_secret_[A-Za-z0-9]|eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}|postgres(ql)?:\/\/[^\s"']+:[^\s"'@]+@/.test(s),'posible clave en '+f);
 }
 console.log('CSP, SRI, schema y secretos OK');}
}
main().then(()=>{console.log('TEST20 OK');process.exit(0);}).catch(e=>{console.error(e);process.exit(1);});
