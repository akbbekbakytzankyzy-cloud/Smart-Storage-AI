// Node 20+, loopback only. Never put bot credentials in index.html.
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const host='127.0.0.1:8787'
const token=process.env.TELEGRAM_BOT_TOKEN
const chat=process.env.TELEGRAM_CHAT_ID
let last=0
createServer(async(req,res)=>{
 const done=(code,msg='')=>{res.writeHead(code,{'Content-Type':'text/plain'});res.end(msg)}
 if(req.headers.host!==host)return done(403)
 try{
 if(req.method==='GET'&&['/','/index.html'].includes(req.url)){
 const html=await readFile(new URL('./index.html',import.meta.url))
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','X-Frame-Options':'DENY','Cache-Control':'no-store'})
 return res.end(html)}
 if(req.method!=='POST'||req.url!=='/notify')return done(404)
 if(req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return done(403)
 if(!token||!chat)return done(503,'Relay unconfigured')
 if(Date.now()-last<1200)return done(429)
 let body=''
 req.setEncoding('utf8')
 for await(const part of req){body+=part;if(body.length>4096)return done(413)}
 const {text}=JSON.parse(body)
 if(typeof text!=='string'||!text.trim())return done(400)
 last=Date.now()
 const result=await fetch('https://api.telegram.org/bot'+token+'/sendMessage',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:chat,text:'[Smart Storage SIMULATION] '+text.slice(0,3000)}),signal:AbortSignal.timeout(10000)})
 const data=await result.json()
 return done(result.ok&&data.ok?200:502)
 }catch{return done(502)}
}).listen(8787,'127.0.0.1',()=>console.log('Open http://'+host))
