import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, resolve, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = path => readFileSync(resolve(root,path),'utf8')
const errors=[]
const check=(ok,message)=>{if(!ok)errors.push(message)}
const required=[
 'README.md','CLAUDE.md','.claude/skills/nestlancer-client-ui/SKILL.md','package.json','package-lock.json','.nvmrc','.gitignore',
 'docs/DECISIONS.md','docs/VISUAL-REFERENCE.md','docs/PAGE-SKELETONS.md','docs/DATA-DICTIONARY.md','docs/BUILD-BRIEF.md',
 'docs/API-ACTION-MAP.md','docs/SCREEN-MAP.md','docs/UI-RESOURCE-ANALYSIS.md','docs/DESIGN-DIRECTION.md','docs/IMPLEMENTATION-PLAN.md',
 'design/tokens.json','design/screen-manifest.json','design/fixtures/client-demo.json','design/fixtures/client-demo.schema.json',
 'design/refs/captures.json','scripts/validate-fixtures.mjs','scripts/validate-handoff.mjs','scripts/validate-spec-only.mjs'
]
for(const file of required)check(existsSync(resolve(root,file)),`required file ${file}`)
const pkg=JSON.parse(read('package.json'))
check(typeof pkg.scripts?.validate === 'string' && pkg.scripts.validate.includes('validate-fixtures.mjs') && pkg.scripts.validate.includes('validate-handoff.mjs'), 'npm run validate invokes both offline checks')
const skill=read('.claude/skills/nestlancer-client-ui/SKILL.md')
check(skill.startsWith('---\nname: nestlancer-client-ui\n') && skill.includes('\ndescription:'), 'Claude skill has valid name/description frontmatter')
check(skill.indexOf('\n---\n',4)>0,'Claude skill frontmatter closes')
const skeletonIds=[...read('docs/PAGE-SKELETONS.md').matchAll(/^### (F\d\d) ·/gm)].map(x=>x[1])
check(skeletonIds.length===20 && new Set(skeletonIds).size===20,'20 unique F03–F22 page skeleton headings')
const schema=JSON.parse(read('design/fixtures/client-demo.schema.json'))
check(schema.$schema==='https://json-schema.org/draft/2020-12/schema','fixture schema uses JSON Schema 2020-12')
const refs=[]
const visit=x=>{if(!x||typeof x!=='object')return;for(const [key,value] of Object.entries(x)){if(key==='$ref')refs.push(value);else visit(value)}}
visit(schema)
for(const ref of refs)check(ref.startsWith('#/$defs/') && Object.hasOwn(schema.$defs,ref.slice('#/$defs/'.length)),`schema local reference ${ref}`)
const tokens=JSON.parse(read('design/tokens.json'))
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)
const luminance=h=>rgb(h).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0)
const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
for(const [name,pair] of Object.entries(tokens.statusPairs))check(contrast(pair.text,pair.background)>=4.5,`${name} badge normal-text contrast >=4.5:1`)
check(contrast(tokens.colors.foreground,tokens.colors.canvas)>=4.5,'foreground/canvas contrast')
check(contrast(tokens.colors.mutedForeground,tokens.colors.surface)>=4.5,'muted/surface contrast')
check(contrast(tokens.colors.action,tokens.colors.actionForeground)>=4.5,'primary button text contrast')
check(contrast(tokens.colors.focusVisible,tokens.colors.surface)>=3,'focus indicator contrasts with surface')
const markdown=[]
function walk(dir){for(const entry of readdirSync(dir,{withFileTypes:true})){if(['node_modules','dist','.git'].includes(entry.name))continue;const full=resolve(dir,entry.name);if(entry.isDirectory())walk(full);else if(entry.name.endsWith('.md'))markdown.push(full)}}
walk(root)
let links=0
for(const file of markdown){const content=readFileSync(file,'utf8');for(const [,raw] of content.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)){
 const href=raw.trim().replace(/^<|>$/g,'').split('#')[0]
 if(!href || /^(https?:|mailto:|data:)/i.test(href))continue
 if(href.startsWith('/')){check(false,`${relative(root,file)} has nonportable absolute link ${href}`);continue}
 const target=resolve(dirname(file),decodeURIComponent(href.split('?')[0]))
 check(target.startsWith(root+'/')||target===root,`${relative(root,file)} links outside archive: ${href}`)
 check(existsSync(target),`${relative(root,file)} has missing local link ${href}`)
 links++
}}
const captures=JSON.parse(read('design/refs/captures.json')).captures
const pngSignature=Buffer.from([137,80,78,71,13,10,26,10])
for(const item of captures){const file=resolve(root,'design/refs',item.file);if(!existsSync(file))continue;check(readFileSync(file).subarray(0,8).equals(pngSignature),`${item.file} is a PNG reference`)}
console.log(`Handoff audit: ${required.length} required files, ${markdown.length} Markdown documents, ${links} portable local links, ${refs.length} schema refs, ${captures.length} PNG references.`)
if(errors.length){errors.forEach(x=>console.error('FAIL',x));process.exitCode=1}
else console.log('PASS offline structure, docs, skill, schema refs and color pairs.')
