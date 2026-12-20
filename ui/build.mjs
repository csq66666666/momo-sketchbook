import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
process.chdir(path.dirname(fileURLToPath(import.meta.url)))
const repo=path.resolve(process.argv[2]||'../../liquid-glass')
const src=path.join(repo,'src')
const dir=path.join(src,'docs/demos')
const ids=fs.readdirSync(dir).filter(i=>i.endsWith('.tsx')).map(i=>i.slice(0,-4)).sort()
const vendor='../vendor/'
const css='@import "tailwindcss" source(none);\n@custom-variant dark (&:where(.dark, .dark *));\n'+
 [dir,path.join(src,'components/liquid-glass')].map(d=>'@source "'+path.relative('.',d).replaceAll('\\','/')+'";').join('\n')
execFileSync(process.execPath,['node_modules/@tailwindcss/cli/dist/index.mjs','-i','-','-o',vendor+'examples.css','--minify'],{input:css})
const shared={absWorkingDir:process.cwd(),bundle:true,minify:true,charset:'utf8',jsx:'automatic',target:'es2022',format:'iife',legalComments:'inline',
 nodePaths:[path.resolve('node_modules')],alias:{'@':src},define:{'process.env.NODE_ENV':'"production"'}}
const imports=ids.map((id,i)=>'import Ex'+i+' from "@/docs/demos/'+id+'";').join('\n')
const demos=ids.map((id,i)=>JSON.stringify(id)+':Ex'+i).join(',')
const code=imports+'\nconst demos={'+demos+'};\n'+fs.readFileSync('gallery.jsx','utf8')
await build({...shared,stdin:{contents:code,loader:'jsx',resolveDir:process.cwd()},outfile:vendor+'examples.js'})
if(fs.existsSync('widgets.jsx'))await build({...shared,entryPoints:['widgets.jsx'],outfile:vendor+'widgets.js'})
if(fs.existsSync('gemini.jsx')){
 await build({...shared,entryPoints:['gemini.jsx'],outfile:vendor+'gemini.js'})
 execFileSync(process.execPath,['node_modules/@tailwindcss/cli/dist/index.mjs','-i','gemini-theme.css','-o',vendor+'gemini.css','--minify'])
}
console.log('Bundled '+ids.length+' upstream demos')
const notices=['react','react-dom','scheduler','tailwindcss','@hugeicons/react','@hugeicons/core-free-icons','@ui-sdk/core','@ui-sdk/react'].map(name=>{
 const dir=path.join('node_modules',name)
 const license=fs.readdirSync(dir).find(file=>/^LICENSE(\.md)?$/i.test(file))
 const meta=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8'))
 return name+' '+meta.version+'\n\n'+fs.readFileSync(path.join(dir,license),'utf8').trim().replace(/[ \t]+$/gm,'')
})
fs.writeFileSync(vendor+'widget-licenses.txt',notices.join('\n\n--------\n\n')+'\n')
// Scope utility classes to the embedded kit. Never reset the site's native elements.
const kit='@import "tailwindcss/theme.css";\n@import "tailwindcss/utilities.css" source(none);\n@custom-variant dark (&:where(.dark, .dark *));\n'+
 ['controls/RangeSlider','controls/Switch','glass-counter','glass-carousel','glass-slide-to-confirm','glass-button','glass-tabs','glass-layer'].map(n=>'@source "'+path.relative('.',path.join(src,'components/liquid-glass',n+'.tsx')).replaceAll('\\','/')+'";').join('\n')
const utils=execFileSync(process.execPath,['node_modules/@tailwindcss/cli/dist/index.mjs','-i','-','--minify'],{input:kit,encoding:'utf8'})
fs.writeFileSync(vendor+'panels.css','@scope (.liquid-kit){'+utils.replace(':root,:host',':scope')+'}\n')
