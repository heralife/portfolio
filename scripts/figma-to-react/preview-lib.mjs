// 변환된 React 컴포넌트를 한 장의 HTML로 묶어 미리보기를 만든다.
// AI가 만든 코드이므로 react와 out 폴더 안의 파일만 불러올 수 있게 제한한다.
import { dirname, join, resolve, sep } from 'node:path'
import { build } from 'esbuild'

export async function buildPreview(entryDir, entryName, outRoot, { background = '#fff' } = {}) {
  const root = resolve(outRoot) + sep
  const result = await build({
    stdin: {
      contents: `import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import C from './${entryName}.jsx'
createRoot(document.getElementById('root')).render(createElement(C))`,
      resolveDir: entryDir, loader: 'js',
    },
    bundle: true, write: false, loader: { '.svg': 'dataurl' }, outdir: 'preview', format: 'iife', jsx: 'automatic', minify: true,
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [{
      name: 'limit-imports',
      setup(b) {
        b.onResolve({ filter: /.*/ }, a => {
          // 검사 대상은 AI가 만든 파일(out 폴더 안)의 import뿐이다. react 내부 파일 등은 그대로 둔다.
          if (!a.importer || !a.importer.startsWith(root)) return
          if (/^react(\/jsx-runtime)?$/.test(a.path)) return
          // 글꼴은 구글 폰트 주소 하나만 허용한다 (CSS의 @import)
          if (a.kind === 'import-rule' && a.path.startsWith('https://fonts.googleapis.com/css2?')) return { path: a.path, external: true }
          if (a.path.startsWith('.') && /\.(jsx|css|svg)$/.test(a.path) && (resolve(dirname(a.importer), a.path)).startsWith(root)) return
          return { errors: [{ text: `허용하지 않는 import: ${a.path}` }] }
        })
      },
    }],
  })
  const file = ext => result.outputFiles.find(f => f.path.endsWith(ext))?.text ?? ''
  const safe = s => s.replace(/<\/(script|style)/gi, '<\\/$1')
  return `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:${background}}${safe(file('.css'))}</style><div id="root"></div><script>${safe(file('.js'))}</script>`
}

export const previewFile = (outRoot, name) => join(outRoot, name, 'preview.html')
