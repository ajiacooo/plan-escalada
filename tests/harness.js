/* La app completa sobre un DOM mínimo simulado: pinta en app.innerHTML, los campos se leen del HTML pintado
   y los eventos se disparan llamando a los manejadores que registró la app. */
const vm=require('vm');
const L=require('./load');
const unesc=s=>s.replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const attr=(tag,n)=>{const m=new RegExp('\\s'+n+'="([^"]*)"').exec(tag);return m?unesc(m[1]):null;};
function parse(html){
 const out={},errors=[];
 const make=(id,o)=>{out[id]=Object.assign({id:id,value:'',checked:false,hidden:false,textContent:'',type:'',
  parentElement:{appendChild(n){errors.push({field:id,msg:n.textContent});},tagName:'DIV',parentElement:null},
  closest(){return null;},getAttribute(){return null;},setAttribute(){},removeAttribute(){},remove(){},scrollIntoView(){},focus(){},select(){},querySelector(){return null;}},o);};
 for(const m of html.matchAll(/<(input|p|div|button|h2)\b[^>]*?\sid="([^"]+)"[^>]*>/g)){
  const t=m[0];make(m[2],{type:attr(t,'type')||'',value:attr(t,'value')||'',checked:/\schecked[\s>]/.test(t),hidden:/\shidden[\s>]/.test(t)});
 }
 for(const m of html.matchAll(/<select\b[^>]*?\sid="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)){
  const o=[...m[2].matchAll(/<option\b[^>]*>/g)].map(x=>x[0]),s=o.find(x=>/\sselected[\s>]/.test(x))||o[0];
  make(m[1],{value:s?attr(s,'value'):''});
 }
 for(const m of html.matchAll(/<textarea\b[^>]*?\sid="([^"]+)"[^>]*>([\s\S]*?)<\/textarea>/g))make(m[1],{value:unesc(m[2])});
 return{els:out,errors:errors};
}
const tick=()=>new Promise(r=>setImmediate(r));
async function boot(o){
 o=o||{};
 const store=Object.assign({},o.store),on={doc:{},win:{}},warns=[];
 const appEl={innerHTML:'',contains(){return false;}},toast={textContent:''};
 let cache=null,dom=null;
 const current=()=>{if(cache!==appEl.innerHTML){cache=appEl.innerHTML;dom=parse(cache);}return dom;};
 const add=m=>(t,f)=>{(m[t]=m[t]||[]).push(f);};
 const location={hash:o.hash||'',origin:'https://ejemplo.test',pathname:'/'};
 const window={addEventListener:add(on.win),scrollTo(){},PLAN_CONFIG:o.config,supabase:o.supabase,turnstile:o.turnstile,claude:o.claude};
 const ctx={window:window,location:location,navigator:{},console:{log:console.log,warn:(...a)=>warns.push(a.join(' ')),error:console.error},
  document:{addEventListener:add(on.doc),activeElement:null,querySelectorAll(){return[];},querySelector(){return null;},
   createElement(){return{textContent:'',setAttribute(){},remove(){},click(){}};},
   getElementById(id){if(id==='app')return appEl;if(id==='toast')return toast;return current().els[id]||null;}},
  localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v);},removeItem:k=>{delete store[k];}},
  crypto:require('crypto').webcrypto,setTimeout:(f,ms)=>ms>50?0:setTimeout(f,ms),clearTimeout,setInterval:()=>1,clearInterval(){},Date,Math,JSON,Promise,Map,Set};
 ctx.globalThis=ctx;vm.createContext(ctx);
 vm.runInContext(L.code(o.names||'S,normAthlete'),ctx);
 const settle=async()=>{for(let i=0;i<8;i++)await tick();await new Promise(r=>setTimeout(r,2));await tick();};
 await settle();
 const fire=async(map,type,ev)=>{for(const f of map[type]||[])f(ev);await settle();};
 const button=a=>({getAttribute:n=>n in a?String(a[n]):null,closest(){return null;},checked:!!a.checked});
 const self={T:ctx.T,store,warns,location,toast,
  html:()=>appEl.innerHTML,
  errors:()=>current().errors,
  el:id=>current().els[id],
  /* escribir en un campo (dispara input en su formulario) */
  async type(id,value,form){const el=current().els[id];if(!el)throw new Error('no existe el campo '+id);if(typeof value==='boolean')el.checked=value;else el.value=value;
   if(form)await fire(on.doc,'input',{target:{id:id,closest:s=>s==='form'?{id:form}:null,getAttribute(){return null;}}});},
  async click(act,data){const d=Object.assign({'data-act':act},data);const b=button(d);await fire(on.doc,'click',{target:{closest:s=>s==='[data-act]'?b:null}});},
  async submit(form){await fire(on.doc,'submit',{preventDefault(){},target:{id:form}});},
  async go(view){location.hash='#'+view;await fire(on.win,'hashchange',{});},
  settle};
 return self;
}
module.exports={boot,parse};
