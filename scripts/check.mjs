import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
export const ids='start onboarding debugging product-discovery architecture scaffold ui-ux-design planning backend-engineering frontend-engineering code-review qa-engineering'.split(' ')

function lines(body){
  let fence
  return body.split(/\r?\n/).filter(line=>{
    if(fence){
      if(new RegExp('^ {0,3}'+fence[0]+'{'+fence.length+',}\\s*$').test(line)) fence=null
      return false
    }
    fence=line.match(/^ {0,3}(`{3,}|~{3,})/)?.[1]
    return !fence
  })
}
function headings(body){
  const found=new Set()
  for(const l of lines(body)){
    if(!/^#{1,6} /.test(l))continue
    const id=l.replace(/^#+ /,'').trim().toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu,'').replaceAll(' ','-')
    let name=id,i=0
    while(found.has(name)) name=id+'-'+(++i)
    found.add(name)
  }
  return found
}
export function check(root, partial=false){
  root=path.resolve(root)
  const inventory=new Map(),seen=new Set()
  const verified=new Map()
  function safe(rel){
    if(verified.has(rel))return verified.get(rel)
    if(!/^(skills|references)(\/|$)/.test(rel)||/[\\:%?#]/.test(rel))throw Error('unsafe path '+rel)
    const parent=path.posix.dirname(rel)
    let p=parent==='.'?root:safe(parent)
    for(const part of [path.posix.basename(rel)]){
      if(!part||part==='.'||part==='..'||!fs.readdirSync(p).includes(part))throw Error('missing '+rel)
      p=path.join(p,part)
      const st=fs.lstatSync(p)
      if(st.isSymbolicLink()||st.isFile()&&st.nlink>1||fs.realpathSync.native(p)!==path.join(fs.realpathSync.native(root),...path.relative(root,p).split(path.sep)))throw Error('alias '+rel)
    }
    verified.set(rel,p)
    return p
  }
  function scan(dir){
    for(const item of fs.readdirSync(safe(dir))){
      const rel=dir+'/'+item,st=fs.statSync(safe(rel))
      if(st.isDirectory())scan(rel)
      else if(!st.isFile()||!rel.endsWith('.md')||item==='SKILL.md'&&rel.split('/').length!==3)throw Error('unexpected resource '+rel)
    }
  }
  scan('skills')
  if(fs.existsSync(path.join(root,'references')))scan('references')
  for(const dir of fs.readdirSync(safe('skills'))){
    const entry='skills/'+dir+'/SKILL.md'
    const body=fs.readFileSync(safe(entry),'utf8')
    const m=body.match(/^---\r?\nname: ([a-z-]+)\r?\ndescription: ([^\r\n]+)\r?\n---\r?\n([\s\S]+)$/)
    if(!m||!m[3].trim()||!m[2].trim()||m[2].length>1024||/: | #|^[\s!&*|>{}['"@]/.test(m[2]))throw Error('metadata '+entry)
    if(seen.has(m[1]))throw Error('duplicate '+m[1])
    seen.add(m[1])
    if(dir!==m[1]||!ids.includes(dir))throw Error('id '+dir)
    const files=new Set(),stack=new Set()
    function visit(file,fragment){
      if(!file.startsWith('skills/'+dir+'/')&&!file.startsWith('references/'))throw Error('outside skill '+file)
      const source=fs.readFileSync(safe(file),'utf8')
      if(fragment&&!headings(source).has(fragment))throw Error('anchor '+fragment+' in '+file)
      if(stack.has(file)) throw Error('cycle '+file)
      if(files.has(file))return
      stack.add(file)
      for(const line of lines(source)){
        if(/^\s*\[[^\]]+\]:/.test(line))throw Error('use inline Markdown links in '+file)
        const clean=line.replace(/`[^`]*`/g,'')
        for(const [,url] of clean.matchAll(/\[[^\]]*\]\(([^)]*)\)/g)){
          if(/^https?:\/\//.test(url))continue
          if(!url||/^[\/]|[\s\\:%?]/.test(url))throw Error('unsafe link '+url)
          const [target,anchor]=url.split('#')
          if(!target){
            if(!headings(source).has(anchor))throw Error('anchor '+url)
          }else visit(path.posix.join(path.posix.dirname(file),target),anchor)
        }
      }
      stack.delete(file)
      files.add(file)
    }
    visit(entry)
    inventory.set(dir,files)
  }
  if(!inventory.size||!partial&&inventory.size!==ids.length)throw Error('missing approved skills')
  return inventory
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
  for(const [name,files] of check('.',process.argv.includes('--partial')))console.log(name,files.size)
