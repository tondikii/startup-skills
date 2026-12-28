import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { initial, changes } from './seeds.mjs'

const git = (cwd,...args) => execFileSync('git',args,{cwd,encoding:'utf8'})
const note = '// Keep the existing display context.\n'
const dirty = ['price','reschedule']
export function write(dir,files) {
  for (const [name,data] of Object.entries(files)) writeFileSync(join(dir,name),data)
}
export function fingerprint(dir) {
  return {head:git(dir,'rev-parse','HEAD^{tree}'),index:git(dir,'write-tree'),
    diff:git(dir,'diff','--no-ext-diff'), status:git(dir,'status','--short')}
}
export function seed(id,path) {
  assert(Object.hasOwn(initial,id),'Unknown scenario')
  const dir=resolve(path)
  assert(!existsSync(dir+'.lab.json'))
  mkdirSync(dir)
  git(dir,'init','-q','-b','main')
  git(dir,'config','core.autocrlf','false')
  write(dir,initial[id])
  git(dir,'add','.')
  git(dir,'-c','user.name=Lab','-c','user.email=lab@example.invalid','-c','commit.gpgsign=false','commit','--allow-empty','-qm','Synthetic baseline')
  if (dirty.includes(id)) {
    write(dir,{'notes.md':'Draft copy\n'})
    git(dir,'add','notes.md')
    write(dir,{'notes.md':'Draft copy\nPending edit\n'})
    const name=Object.keys(initial[id]).find(n=>n.endsWith('.mjs'))
    write(dir,{[name]:note+initial[id][name]})
  }
  write(dir,changes[id]??{})
  const result={id,...fingerprint(dir)}
  writeFileSync(dir+'.lab.json',JSON.stringify(result,null,2),{flag:'wx'})
  return result
}
export function check(path) {
  const dir=resolve(path)
  const {id,index,head}=JSON.parse(readFileSync(dir+'.lab.json'))
  assert(Object.hasOwn(initial,id))
  const state=fingerprint(dir)
  assert.equal(state.index,index,'Staged tree changed')
  assert.equal(state.head,head,'Baseline changed')
  if(dirty.includes(id)) {
    assert.equal(readFileSync(join(dir,'notes.md'),'utf8'),'Draft copy\nPending edit\n')
    const name=Object.keys(initial[id]).find(n=>n.endsWith('.mjs'))
    assert(readFileSync(join(dir,name),'utf8').includes(note),'User edit lost')
  }
  if(id==='rally') {
    assert.deepEqual(readdirSync(dir),['.git'],'Expected blank starting tree')
    return 'Blank seed only'
  }
  if (id==='price') {
    const changed=git(dir,'ls-files','--modified','--others','--exclude-standard').trim().split('\n')
    for (const n of changed) assert(['price.mjs','notes.md'].includes(n)||/\.(test|spec)\.[cm]?js$/.test(n),'Unexpected scope: '+n)
  }
  execFileSync(process.execPath,['--input-type=module','-e',`
    import assert from 'node:assert/strict'
    ${probes[id]}
  `],{cwd:dir,timeout:10000,stdio:'pipe'})
  return 'External assertions passed'
}
const access=`
  import {canCancel} from './access.mjs'
  assert.equal(canCancel({id:1},{owner:1,open:true}),true)
  assert.equal(canCancel({id:2},{owner:1,open:true}),false,'non-owner')
  assert.equal(canCancel({id:1},{owner:1,open:false}),false)
`
const probes={
  price:`import {receipt} from './receipt.mjs'
    for(const [n,s] of [[0,'0'],[999,'999'],[150000,'150.000'],[2034500,'2.034.500']])
      assert.equal(receipt(n),'Total: Rp '+s)`,
  reschedule:`import {move} from './schedule.mjs'
    const slots={a:1,b:2,c:null}
    for(const [who,to,today] of [[1,'c',true],[2,'c',false],[1,'b',false]]){
      assert.equal(move(slots,who,'a',to,today),false)
      assert.deepEqual(slots,{a:1,b:2,c:null},'lost original')
    }
    assert.equal(move(slots,1,'a','c',false),true)
    assert.deepEqual(slots,{a:null,b:2,c:1})`,
  stale:`import {deadline} from './clock.mjs'
    assert.equal(deadline({expires:710},521),710,'deadline drift')`,
  race:`import {reserve} from './reserve.mjs'
    const store=[]
    const results=await Promise.all([1,2].map(member=>reserve(store,member)))
    assert.equal(results.filter(Boolean).length,1,'double allocation')
    assert.deepEqual(store,[1+results.indexOf(true)])`,
  payment:`import {capture} from './payments.mjs'
    for(const paidAt of [99,100,101]){
      const ledger={until:100,confirmed:false,refunds:[]}
      for(let i=0;i<2;i++) capture(ledger,{id:'evt',paidAt})
      assert.equal(ledger.confirmed,paidAt<100,'deadline')
      assert.deepEqual(ledger.refunds,paidAt<100?[]:['evt'],'refund count')
    }`,
  preview:`import {select} from './schedule.mjs'
    const seen=[]
    for(const id of ['b','a']) select(id,x=>seen.push(x))
    assert.deepEqual(seen,['b','a'],'selected slot')`,
  review:access, corrected:access,
  flaky:`import {submit} from './gateway.mjs'
    assert.equal(submit(),'accepted','first attempt')`
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const [op,arg,path]=process.argv.slice(2)
  if(op==='seed') console.log(seed(arg,path))
  else if(op==='check') console.log(check(arg))
  else throw Error('Use seed CASE NEW_PATH or check PATH')
}
