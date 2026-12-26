import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const pkg=JSON.parse(readFileSync(resolve(root,'package.json'),'utf8'))
const readme=readFileSync(resolve(root,'README.md'),'utf8')
const errors=[]
for(const path of ['src','index.html','vite.config.ts','tsconfig.json','node_modules','dist','design/runs'])if(existsSync(resolve(root,path)))errors.push(`spec-only archive must exclude ${path}`)
if(pkg.dependencies || pkg.devDependencies)errors.push('package must contain no app/runtime dependencies')
if(!readme.includes('no frontend application') && !readme.includes('no frontend source'))errors.push('README must state that no frontend exists')
const permitted=new Set(['.claude','design','docs','scripts'])
for(const entry of readdirSync(root,{withFileTypes:true}))if(entry.isDirectory()&&!permitted.has(entry.name))errors.push(`unexpected directory in spec-only archive: ${entry.name}`)
if(errors.length){errors.forEach(x=>console.error('FAIL',x));process.exitCode=1}
else console.log('PASS spec-only archive: no UI source, runtime dependencies, generated assets or extra directories.')
