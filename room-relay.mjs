// Optional local simulation relay. Run node room-relay.mjs 192.168.x.x on a trusted private Wi-Fi network.
import {createServer} from 'node:http'
import {randomBytes} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {networkInterfaces} from 'node:os'
const addresses=Object.values(networkInterfaces()).flat().filter(x=>x.family==='IPv4'&&/^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(x.address)).map(x=>x.address)
const ip=process.argv[2]||addresses[0]
if(!addresses.includes(ip))throw Error('Connect to a trusted private Wi-Fi network first.')
const key=()=>randomBytes(24).toString('hex'),writer=key(),reader=key()
const page=readFileSync(new URL('./predefence.html',import.meta.url))
let current=null
const mobile=`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><title>Storage room 01</title><style>body{background:#102942;color:#fff;margin:6vw;font:16px/1.5 system-ui}section{background:white;color:#18324a;padding:18px;border-radius:14px;margin:12px 0;white-space:pre-line}h2{margin:8px 0}small{color:#adcce7}</style><small>ROOM 01 / SIMULATION / VIEW ONLY</small><h2 id="status">Connecting</h2><section id="info">Waiting for the operator console</section><section id="devices"></section><script>
async function refresh(){
try{const res=await fetch('/state',{headers:{Authorization:'Bearer '+location.hash.slice(1)},signal:AbortSignal.timeout(3500)})
if(!res.ok)throw Error()
let data=await res.json()
if(!data||data.stale)throw Error()
let r=data.row
document.getElementById('status').textContent=r.status+' · '+r.time
document.getElementById('info').textContent=r.profile+'\\n\\n'+r.summary
document.getElementById('devices').textContent='Goods: '+r.readings[0]+'\\nEntry: '+r.readings[1]+'\\nDoor: '+r.readings[3]+'\\n\\n'+r.fan+'\\n\\n'+r.water
}catch{document.getElementById('status').textContent='No fresh data';document.getElementById('info').textContent='Check the console and local connection.';document.getElementById('devices').textContent=''}
setTimeout(refresh,2000)}
refresh()</script>`
function serve(local){return createServer(async(req,res)=>{
res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer')
function finish(code,body='',mime='text/plain'){res.writeHead(code,{'Content-Type':mime+'; charset=utf-8'});res.end(body)}
if(req.url===(local?'/console':'/phone')&&req.method==='GET')return finish(200,local?page:mobile,'text/html')
if(req.url!=='/state'||req.headers.authorization!=='Bearer '+(local?writer:reader))return finish(403)
if(!local&&req.method==='GET')return finish(200,JSON.stringify(current&&{row:current.row,stale:Date.now()-current.time>7000}),'application/json')
if(local&&req.method==='POST'){try{let data='';for await(const buf of req){data+=buf;if(data.length>8192)return finish(413)}
let row=JSON.parse(data);if(!Array.isArray(row.readings))return finish(400)
current={time:Date.now(),row};return finish(204)}catch{return finish(400)}}
finish(405)
})}
serve(true).listen(8741,'127.0.0.1',()=>console.log('Laptop: http://127.0.0.1:8741/console#'+writer))
serve(false).listen(8742,ip,()=>console.log('Phone: http://'+ip+':8742/phone#'+reader))
