import test from 'node:test'
import assert from 'node:assert/strict'
import {aggregate} from './measure.mjs'

const trial={id:'a',scenario:'price',environment:'lab',condition:'none',evidence:'trace',
  start:'2026-01-01T00:00:00Z',end:'2026-01-01T00:00:10Z',result:'PASS',
  input:100,cached:75,output:25,activeMs:7000,waitMs:2000,setupMs:1000,
  reads:null,tools:4,rework:0,interruptions:0,researchMs:null}
test('Only completed comparable runs contribute to the median',()=>{
  const [group,other]=aggregate([trial,{...trial,id:'b',end:'2026-01-01T00:00:20Z'},
    {...trial,id:'c',result:'FAIL'},{...trial,id:'d',environment:'other',result:'BLOCKED'}])
  assert.deepEqual(group.acceptedMetrics.wallMs,{median:15000,min:10000,max:20000})
  assert.equal(group.acceptedMetrics.tokens.median,125)
  assert.equal(group.excluded[0].tokens,125)
  assert.equal(group.acceptedMetrics.reads,null)
  assert.equal(other.acceptedMetrics.wallMs,null)
})
test('Reject invalid usage, duplication and concurrent wall-time sums',()=>{
  assert.throws(()=>aggregate([trial,trial]),/Duplicate/)
  assert.throws(()=>aggregate([{...trial,cached:110}]),/cache/)
  assert.throws(()=>aggregate([{...trial,activeMs:11000}]),/Overlapping/)
})

import {probeTiming} from './runtime.mjs'

test('Rally admission separates observed effects from legacy PASS claims',async ()=>{
  const traces=Object.fromEntries(['setup','preview','live','permissions','race','reload','payment','reassignment','retry'].map(key=>[key,key+'.log']))
  const conflict={statuses:[409,201],owners:[1],messageVisible:true,selected:null,canConfirm:false}
  const timing=await probeTiming({
    hold:left=>Math.min(left,300000),
    capture:({arrival,deliveries})=>{
      assert.equal(deliveries,2)
      return {confirmed:arrival<0,refunds:Number(arrival>=0)}
    }
  })
  const runtime={...timing,conflict,traces}
  const report=runtime=>aggregate([{...trial,scenario:'rally',runtime}])
  assert.equal(report(runtime)[0].accepted,1)
  assert.throws(()=>report(),/runtime evidence/)
  assert.throws(()=>report({...runtime,near:300000}),/session cap/)
  assert.throws(()=>report({...runtime,normal:600000}),/normal duration/)
  for(const change of [{confirmed:true},{refunds:2}]){
    const bad=structuredClone(runtime)
    Object.assign(bad.payments[1],change)
    assert.throws(()=>report(bad),/arrival/)
  }
  for(const change of [{messageVisible:false},{selected:'S2'},{canConfirm:true},{owners:[0]}]){
    assert.throws(()=>report({...runtime,conflict:{...conflict,...change}}),/loser|owner/)
  }
  assert.throws(()=>report({...runtime,traces:{...traces,preview:''}}),/preview/)
  assert.equal(aggregate([{...trial,scenario:'rally',result:'FAIL'}])[0].accepted,0)
})
