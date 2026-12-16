import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { preview } from 'vite'

const documents = [
  { route: '/', selector: '#profile', path: 'dist/pdf/resume.pdf' },
  { route: '/sideproject', selector: '.case-study', path: 'dist/pdf/side-project.pdf' },
]
const fontPath = fileURLToPath(import.meta.resolve('pretendard/dist/web/variable/woff2/PretendardVariable.woff2'))

async function launchBrowser() {
  if (process.platform === 'linux' && process.arch === 'x64') {
    // Vercel 빌드에서는 시스템 Chrome에 의존하지 않는다.
    const { default: serverless } = await import('@sparticuz/chromium')
    return chromium.launch({ executablePath: await serverless.executablePath(), args: serverless.args })
  }

  const cli = fileURLToPath(new URL('cli.js', import.meta.resolve('playwright/package.json')))
  execFileSync(process.execPath, [cli, 'install', '--only-shell', '--no-remove', 'chromium'], { stdio: 'inherit' })
  return chromium.launch()
}

async function generatePdfs(baseURL) {
  const browser = await launchBrowser()
  try {
    const page = await browser.newPage({ baseURL, colorScheme: 'light', locale: 'ko-KR' })
    await page.emulateMedia({ media: 'print' })
    await page.route('**/pretendard.woff2', route => route.fulfill({ path: fontPath }))

    for (const { route, selector, path } of documents) {
      await page.goto(route)
      await page.locator(selector).first().waitFor()
      await page.addStyleTag({ path: 'scripts/pdf.css' })
      await page.evaluate(async () => {
        const font = new FontFace('Pretendard', 'url(/pretendard.woff2)', { weight: '100 900' })
        document.fonts.add(await font.load())
        document.documentElement.style.fontFamily = 'Pretendard, sans-serif'
        await Promise.all(Array.from(document.images, image => image.decode()))
        await document.fonts.ready

        // 갤러리 원본 링크에 임시 빌드 서버 주소가 남지 않도록 한다.
        document.querySelectorAll('.case-screen a').forEach(link => link.removeAttribute('href'))
      })
      await page.pdf({ path, preferCSSPageSize: true, printBackground: true })
      console.log(`Generated ${path}`)
    }
  } finally {
    await browser.close()
  }
}

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
try {
  await generatePdfs(server.resolvedUrls.local[0])
} finally {
  await server.close()
}
