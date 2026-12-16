<template>
  <header class="document-toolbar">
    <div class="breadcrumb">
      <span>REVE</span>
      <span aria-hidden="true">/</span>
      {{ title }}
    </div>
    <div class="toolbar-actions">
      <DefaultTooltip
        label="PDF 내보내기 도움말"
        content="PDF를 다운로드합니다. 미리보기가 열리면 다운로드 또는 공유 메뉴에서 저장하세요."
      />
      <button
        type="button"
        class="button button-secondary"
        :aria-pressed="preview"
        @click="preview = !preview"
      >
        {{ preview ? '웹 화면으로' : '미리보기' }}
      </button>
      <a
        class="button button-primary"
        :href="pdfUrl"
        :download="filename"
      >
        <span class="icon icon-download" aria-hidden="true"></span>
        PDF 다운로드
      </a>
    </div>
  </header>
  <div
    v-if="preview"
    class="preview-notice"
    role="status"
  >
    <strong>A4 · 세로</strong>
    <span>문서 너비 미리보기입니다. 실제 페이지 나눔은 PDF에서 확인하세요.</span>
  </div>
</template>

<script setup lang="ts">
import { DefaultTooltip } from '@/shared/ui/tooltip'

const preview = defineModel<boolean>({ required: true })
const props = defineProps<{
  title: string
  pdf: 'resume' | 'side-project'
  filename: string
}>()

const pdfUrl = `${import.meta.env.DEV ? '/dist' : ''}/pdf/${props.pdf}.pdf`
</script>
