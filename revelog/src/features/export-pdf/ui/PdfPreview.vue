<template>
  <section class="pdf-preview" :aria-label="`${title} PDF 미리보기`">
    <p role="status">{{ status }}</p>
    <div ref="pages" class="pdf-preview-pages"></div>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import type { PDFDocumentLoadingTask, RenderTask } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'

const props = defineProps<{ url: string; title: string }>()
const pages = useTemplateRef('pages')
const status = ref('PDF를 불러오는 중입니다…')
let documentTask: PDFDocumentLoadingTask | undefined
let renderTask: RenderTask | undefined

onMounted(async () => {
  try {
    const { getDocument, GlobalWorkerOptions } = await import('pdfjs-dist/legacy/build/pdf.mjs')
    if (!pages.value) return

    GlobalWorkerOptions.workerSrc = workerUrl
    documentTask = getDocument({ url: props.url })
    const pdf = await documentTask.promise

    for (let number = 1; number <= pdf.numPages; number++) {
      const page = await pdf.getPage(number)
      if (!pages.value) return

      // A4를 화면에 맞춰 줄이더라도 확대해서 읽을 수 있게 2배 해상도로 그린다.
      const viewport = page.getViewport({ scale: (96 / 72) * 2 })
      const canvas = document.createElement('canvas')
      canvas.width = Math.ceil(viewport.width)
      canvas.height = Math.ceil(viewport.height)
      canvas.setAttribute('role', 'img')
      canvas.setAttribute('aria-label', `${props.title} PDF ${number}페이지`)
      renderTask = page.render({ canvas, viewport })
      await renderTask.promise
      if (!pages.value) return
      pages.value.append(canvas)
      status.value = `A4 · 세로 · 총 ${pdf.numPages}페이지`
    }
  } catch {
    if (!pages.value) return
    status.value = 'PDF 미리보기를 불러오지 못했습니다. 웹 화면으로 돌아가거나 PDF를 다운로드해 주세요.'
  } finally {
    if (documentTask && !documentTask.destroyed) await documentTask.destroy()
  }
})

onBeforeUnmount(() => {
  if (documentTask && !documentTask.destroyed) {
    renderTask?.cancel()
    void documentTask.destroy()
  }
})
</script>
