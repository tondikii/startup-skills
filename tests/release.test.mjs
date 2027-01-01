import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {check,ids} from '../scripts/check.mjs'
import {build,roots,version} from '../scripts/package.mjs'

for (const id of ids) {
  test('direct installation in an empty project: ' + id, t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'direct-'))
    t.after(() => fs.rmSync(root, { recursive: true, force: true }))
    const folder = 'skills/' + id
    fs.cpSync(folder, path.join(root, folder), { recursive: true })
    const graph = check(root, true)
    assert.deepEqual([...graph.keys()], [id])
    const files = graph.get(id)
    assert(files.has(folder + '/shared/references/operations.md'))
    for (const file of files) {
      if (!file.startsWith(folder + '/shared/')) continue
      const original = file.slice((folder + '/shared/').length)
      assert.equal(fs.readFileSync(path.join(root, file), 'utf8').replaceAll('\r\n', '\n'),
        fs.readFileSync(original, 'utf8').replaceAll('\r\n', '\n'), file)
    }
  })
}

test('real catalog and all standalone editions include approval policy in isolation',t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'release-'))
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}))
  const source=check('.')
  for(const only of [undefined,...ids]){
    const out=path.join(root,only??'full')
    build('.',out,{only})
    for(const [host,sub] of Object.entries(roots)){
      const base=path.join(out,host,sub)
      const graph=check(base,!!only)
      const inventory=JSON.parse(fs.readFileSync(path.join(out,host,'inventory.json')))
      assert.equal(inventory.version,version)
      assert.deepEqual(inventory.skills,only?[only]:[...ids].sort())
      assert.deepEqual([...graph.keys()].sort(),inventory.skills)
      for(const [id,files] of graph){
        assert.equal(files.size,source.get(id).size)
        const policy='skills/'+id+'/shared/references/operations.md'
        assert(files.has(policy))
        assert.match(fs.readFileSync(path.join(base,policy),'utf8'),/Default to Balanced/)
      }
    }
  }
})
