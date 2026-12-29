<template>
  <div
    class="resume-workspace sideproject-workspace"
    :class="{ 'is-preview': preview }"
  >
    <DocumentToolbar
      v-model="preview"
      title="Side Project"
      pdf="side-project"
      filename="곽효재_사이드프로젝트.pdf"
    />

    <div class="resume-document sideproject-document">
      <SideProjectCaseStudy
        v-for="(project, index) in sideProjects"
        :key="project.id"
        :project="project"
        :index="index"
      />

      <footer class="document-footer">
        <span>REVE / Side Project</span>
        <span>곽효재 · 포트폴리오</span>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { DocumentToolbar } from '@/features/export-pdf'
import SideProjectCaseStudy from './SideProjectCaseStudy.vue'
import { sideProjects } from '@/entities/side-project'

const preview = ref(false)
</script>
