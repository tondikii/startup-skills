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
