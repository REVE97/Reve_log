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
        content="미리보기에서 PDF의 페이지 구성을 확인할 수 있습니다. 다운로드한 파일이 브라우저에서 열리면 공유 메뉴에서 저장하세요."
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
        <AppIcon name="download" :size="16" />
        PDF 다운로드
      </a>
    </div>
  </header>
  <PdfPreview v-if="preview" :url="pdfUrl" :title="title" />
</template>

<script setup lang="ts">
import { AppIcon } from '@/shared/ui/icon'
import { DefaultTooltip } from '@/shared/ui/tooltip'
import PdfPreview from './PdfPreview.vue'

const preview = defineModel<boolean>({ required: true })
const props = defineProps<{
  title: string
  pdf: 'resume' | 'side-project'
  filename: string
}>()

const pdfUrl = `${import.meta.env.DEV ? '/dist' : ''}/pdf/${props.pdf}.pdf`
</script>
