import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {check} from '../scripts/check.mjs'

test('resource closure and broken graph controls', t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'graph-'))
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}))
  function put(rel,body){
    const p=path.join(root,rel)
    fs.mkdirSync(path.dirname(p),{recursive:true})
    fs.writeFileSync(p,body)
    return p
  }
  const entry='skills/start/SKILL.md'
  const meta='---\nname: start\ndescription: Route requests\n---\n'
  const load=()=>check(root,true)
  put(entry,meta+'~~~md\n[x](bad)\n~~~\n[x](https://example.org) [y](../../references/a.md#one)')
  put('references/a.md','# One\n[y](b.md)')
  assert.throws(load,/missing/)
  const file=put('references/b.md','OK')
  assert.equal(load().get('start').size,3)
  assert.throws(()=>check(root),/missing/)
  put(entry,meta+'[guide][guide]\n\n[guide]: ../../references/missing.md')
  assert.throws(load,/inline/)
  put(entry,meta+'[guide](../../references/a.md)')
  put('references/b.md','[y](a.md)')
  assert.throws(load,/cycle/)
  for(const link of ['../../../outside','../../references/a.md#bad','%2e%2e/x','C:/bad','/bad']){
    put(entry,meta+'[x]('+link+')')
    assert.throws(load)
  }
  put(entry,'bad')
  assert.throws(load,/metadata/)
  put(entry,meta.replace('start','planning')+'x')
  assert.throws(load,/id/)
  put(entry,meta+'x')
  put('skills/z/SKILL.md',meta+'x')
  assert.throws(load,/duplicate/)
  fs.rmSync(path.join(root,'skills/z'),{recursive:true})
  fs.linkSync(file,path.join(root,'references/alias.md'))
  assert.throws(load,/alias/)
})
