import {readFileSync,writeFileSync,appendFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {checkRuntime} from './runtime.mjs'
import assert from 'node:assert/strict'

const stats = values => {
  if(!values.length || values.some(x=>x==null)) return null
  const v=[...values].sort((a,b)=>a-b)
  const i=Math.floor(v.length/2)
  return {median:v.length%2?v[i]:(v[i-1]+v[i])/2,min:v[0],max:v.at(-1)}
}
const metrics=['activeMs','waitMs','setupMs','tools','reads','rework','interruptions','researchMs','input','cached','output']
const valid=n=>Number.isFinite(n)&&n>=0
export function aggregate(records){
  const seen=new Set(), groups=new Map()
  for(const row of records){
    for(const key of ['id','scenario','environment','condition','evidence']) assert(row[key]?.trim(),key)
    assert(!seen.has(row.id),'Duplicate run')
    seen.add(row.id)
    assert(['PASS','FAIL','BLOCKED','N/A'].includes(row.result))
    if(row.scenario==='rally' && row.result==='PASS'){
      assert.ok(row.runtime,'Rally PASS requires runtime evidence')
      checkRuntime(row.runtime)
    }
    const wallMs=Date.parse(row.end)-Date.parse(row.start)
    assert(valid(wallMs),'Invalid interval')
    for(const k of metrics) assert(row[k]===null||valid(row[k]),k)
    assert(row.cached===null||row.input!==null&&row.cached<=row.input,'Invalid cache')
    assert(row.activeMs+row.waitMs+row.setupMs<=wallMs,'Overlapping phases')
    const tokens=row.input===null||row.output===null?null:row.input+row.output
    const key=JSON.stringify([row.scenario,row.environment,row.condition])
    if(!groups.has(key)) groups.set(key,[])
    groups.get(key).push({...row,wallMs,tokens})
  }
  return [...groups].map(([key,rows])=>{
    const passed=rows.filter(r=>r.result==='PASS')
    return {group:JSON.parse(key),runs:rows.length,accepted:passed.length,
      acceptedMetrics:Object.fromEntries(['wallMs','tokens',...metrics].map(k=>[k,stats(passed.map(r=>r[k]))])),
      excluded:rows.filter(r=>r.result!=='PASS').map(({id,result,wallMs,tokens})=>({id,result,wallMs,tokens}))}
  })
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [op,file,...args]=process.argv.slice(2)
  const now=new Date().toISOString()
  if(op==='start'){
    const [id,scenario,environment,condition]=args
    const run={id,scenario,environment,condition,start:now,end:null,result:null,evidence:null,quality:null}
    for(const k of metrics)run[k]=null
    writeFileSync(file,JSON.stringify(run,null,2),{flag:'wx'})
  }else if(op==='event'){
    appendFileSync(file+'.events',JSON.stringify([now,...args])+'\n')
  }else if(op==='report'){
    console.log(JSON.stringify(aggregate([file,...args].map(p=>JSON.parse(readFileSync(p)))),null,2))
  }else throw Error('Use start, event or report')
}
