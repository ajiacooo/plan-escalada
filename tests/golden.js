/* Huellas de resultados que no deben cambiar (p. ej. el plan de un perfil existente).
   Si el cambio del plan es intencional: UPDATE_GOLDEN=1 bash tests/run.sh y revisar el diff. */
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert');
const FILE=path.join(__dirname,'fixtures','golden.json');
const read=()=>{try{return JSON.parse(fs.readFileSync(FILE,'utf8'));}catch(e){return{};}};
const data=read();let dirty=false;
function same(key,value,msg){
 const h=crypto.createHash('sha256').update(String(value)).digest('hex').slice(0,24);
 if(process.env.UPDATE_GOLDEN){data[key]=h;dirty=true;return;}
 assert.strictEqual(h,data[key],'cambió el resultado guardado «'+key+'» '+(msg||''));
}
process.on('exit',c=>{if(dirty&&!c)fs.writeFileSync(FILE,JSON.stringify(Object.assign(read(),data),null,1)+'\n');});
module.exports={same};
