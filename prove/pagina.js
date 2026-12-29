/* percorso della pagina da provare; le immagini delle prove finiscono in out/ */
const path=require('path'),fs=require('fs');const out=path.join(__dirname,'..','out');fs.mkdirSync(out,{recursive:true});process.chdir(out);
module.exports=path.join(__dirname,'..','viaggio-bratislava-vienna.html');
