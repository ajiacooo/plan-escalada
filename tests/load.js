/* Carga la lógica de index.html (último <script>) para probarla con node, sin dependencias.
   INDEX=ruta permite correr las mismas pruebas contra otra versión del archivo. */
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
const INDEX=process.env.INDEX||path.join(ROOT,'index.html');
const BASE='normTests,gripAsym,horstLow,dinOn,kgFromUnit,latestTests,diagnose,normRevisiones,csvAthletes,toCsv,normAthlete,generatePlan,content,nameOf,rocaRuns,rocaAviso,blockHtml,athleteToForm,weekIndex,paradaSugerida,dedoSeries,effAthlete,ratioDedos,injAthlete,injuryState';
const html=()=>fs.readFileSync(INDEX,'utf8');
function script(){const m=html().match(/<script>\n([\s\S]*?)<\/script>/g);return m[m.length-1].replace(/<\/?script>/g,'');}
/* names: lista separada por comas de lo que se expone en T */
function code(names){const c=script(),k=c.lastIndexOf('}');return c.slice(0,k)+'\nglobalThis.T={'+(names||BASE)+'};\n}';}
module.exports={ROOT,INDEX,html,script,code};
