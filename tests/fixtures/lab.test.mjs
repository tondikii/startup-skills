import test from 'node:test'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {seed,check,write} from './lab.mjs'
import {initial,controls} from './seeds.mjs'

for(const id of Object.keys(initial)) test(id,t=>{
  const root=mkdtempSync(join(tmpdir(),'skills-lab-'))
  t.after(()=>rmSync(root,{recursive:true,force:true}))
  const first=join(root,'first'),other=join(root,'other')
  assert.deepEqual(seed(id,first),seed(id,other))
  assert.throws(()=>seed(id,first))
  for (const dir of [first,other]) {
    const clean=['corrected','rally'].includes(id)
    if(clean) check(dir)
    else assert.throws(()=>check(dir),/AssertionError/)
    if(id==='flaky') check(dir)
    const patch={...controls[id]}
    if(['price','reschedule'].includes(id)){
      const name=Object.keys(patch).find(n=>n.endsWith('.mjs'))
      assert.throws(()=>{write(dir,patch);check(dir)},/User edit lost/)
      patch[name]='// Keep the existing display context.\n'+patch[name]
    }
    write(dir,patch)
    if(clean) assert.throws(()=>check(dir),/AssertionError|blank starting tree/)
    else check(dir)
  }
})
