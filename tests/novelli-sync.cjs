const auth={currentUser:{email:"andrea.novelli.to.94@gmail.com"}}
const js=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(js)
const db={collection:()=>({doc(){}})},window={addEventListener(){}},els={},document={getElementById:id=>els[id]??={style:{},value:'',closest:()=>({}),parentElement:{}},querySelector:()=>({}),querySelectorAll:()=>[]},localStorage={getItem:k=>els[k],setItem:(k,v)=>els[k]=v},alert=m=>{throw Error(m)},confirm=()=>true,prompt=()=>'42',assert=require('assert')
eval(js.slice(js.indexOf('let finanzeMovimenti'),js.indexOf('function rettificaSaldo')+js.split('function rettificaSaldo')[1].indexOf('\n        }')+35)+`
;(async()=>{
chiavePersonale='test'; widgetMovimenti=[{tipo:'spesa',importo:7}]; scegliConto(true)
const saldo=()=>saldoInCentesimi(tuttiMovimentiFinanze())
assert.equal(saldo(),0)
campo('finanze-importo').value='10.12'; campo('finanze-desc').value='Cena'; await aggiungiTransazione()
assert.equal(saldo(),-1012)
let id=tuttiMovimentiFinanze()[0].id
await scriviFinanza(id,{active:true,cents:100,date:'2027-01-01',note:'abc'},0)
assert.equal(saldo(),100)
await eliminaTransazione(id);assert.equal(saldo(),0)
rettificaSaldo(); assert.equal(saldo(),4200)
await confermaSaldoBanca();assert.equal(leggiPersonale().verifica.saldo,4200)
scegliConto(false);assert.equal(saldo(),-700)
scegliConto(true);assert.equal(saldo(),4200)
let server={protocol:2,rows:[],pending:[],conflicts:[],updatedAt:{toDate:()=>new Date()}};
let send
const ref={onSnapshot:(o,f)=>{send=()=>f({data:()=>server,metadata:{}});send();return ()=>{}}}
db.collection=()=>({doc:()=>ref})
db.runTransaction=async cb=>{await cb({get:async()=>({data:()=>server}),update:(doc,value)=>Object.assign(server,value)});send()}
els['test.telefono']='abcdefghijklmno123456789'
ascoltaNovelli()
await importaNovelli()
assert.equal(server.pending.length,1)
assert.equal(saldo(),4200)
assert.equal(righePersonali(leggiPersonale()).length,0)
function ack(){
 for(const p of server.pending){
    server.rows=server.rows.filter(r=>r.id!==p.id)
    if(!p.deleted)server.rows.push({...p,revision:p.base+1})
 }
 server.pending=[];send()
}
ack()
assert.equal(saldo(),4200)
campo('voce-personale').value='Revolut'
campo('finanze-importo').value='10.12'
campo('finanze-desc').value='Cena'
await aggiungiTransazione()
assert.equal(server.pending[0].note,'[Revolut] Cena')
assert.equal(saldo(),3188)
ack()
let n=novelli.find(m=>m.voce==='Revolut')
assert(await scriviFinanza(n.id,{active:true,cents:-30,date:'2027-01-01',note:'Cena',voce:'Satispay'},n.revision))
ack()
assert.equal(saldoVoce(novelli,'Revolut'),0)
assert.equal(saldoVoce(novelli,'Satispay'),-30)
await eliminaTransazione(n.id)
assert.equal(saldo(),4200)
ack()
assert.equal(novelli.length,1)
server.rows.push({id:'andro',note:'[Contanti] Pizza',date:'2027-01-01',cents:-100,createdAt:100,revision:0})
send()
assert.equal(saldo(),4100)
assert.equal(saldoInCentesimi(movimentiFamiglia()),-700)
console.log('OK')
})()`)
