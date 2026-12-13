const fs=require('node:fs')
for(let f of ['','/labs','/data','/vendor','/vendor/fonts']){fs.mkdirSync('dist'+f,{recursive:true});for(let x of fs.readdirSync('src'+f).sort())if(fs.statSync('src'+f+'/'+x).isFile())fs.writeFileSync('dist'+f+'/'+x,fs.readFileSync('src'+f+'/'+x))}
let scripts=['data','labs'].flatMap(dir=>fs.readdirSync('src/'+dir).filter(x=>x.endsWith('.js')).sort().map(x=>'<script src="'+dir+'/'+x+'"></script>'))
fs.writeFileSync('dist/index.html',fs.readFileSync('src/index.html','utf8').replace('<!--modules-->',scripts.join('\n')))
console.log(scripts.length+' modules')
