<template>
  <aside class="sidebar" @keydown.esc="dismissMenu">
    <RouterLink
      to="/"
      class="sidebar-brand"
      aria-label="REVE 홈"
      @click="menuOpen = false"
    >
      <span>REVE</span>
    </RouterLink>
    <DarkModeToggle />
    <button
      ref="menuButton"
      type="button"
      class="menu-toggle"
      aria-controls="sidebar-links"
      :aria-expanded="menuOpen"
      :aria-label="menuOpen ? '메뉴 닫기' : '메뉴 열기'"
      @click="menuOpen = !menuOpen"
    >
      <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="20" />
    </button>
    <div
      id="sidebar-links"
      class="sidebar-scroll"
      :class="{ 'is-open': menuOpen }"
      @click="handleLinkClick"
    >
      <nav
        class="sidebar-nav"
        aria-label="주 메뉴"
      >
        <RouterLink
          to="/"
          class="nav-item"
        >
          <AppIcon name="resume" />
          Resume
        </RouterLink>
        <RouterLink
          to="/sideproject"
          class="nav-item"
        >
          <AppIcon name="sideproject" />
          Side Project
        </RouterLink>
        <RouterLink
          to="/engineering"
          class="nav-item"
          :class="{ 'router-link-active': $route.meta.collection === 'engineering' }"
        >
          <AppIcon name="engineering" />
          Engineering
        </RouterLink>
        <RouterLink
          to="/product-log"
          class="nav-item"
          :class="{ 'router-link-active': $route.meta.collection === 'product-log' }"
        >
          <AppIcon name="product-log" />
          Product Log
        </RouterLink>
        <div class="labs-nav-group">
          <button
            type="button"
            class="nav-item labs-nav-toggle"
            :class="{ 'router-link-active': isLabs }"
            :aria-expanded="labsOpen"
            aria-controls="labs-subnav"
            @click="labsOpen = !labsOpen"
          >
            <AppIcon name="labs" />
            Labs
            <AppIcon
              class="labs-chevron"
              :name="labsOpen ? 'chevron-up' : 'chevron-down'"
              :size="16"
            />
          </button>
          <div
            v-show="labsOpen"
            id="labs-subnav"
            class="labs-subnav"
          >
            <RouterLink to="/labs/createmarkdown">Markdown 만들기</RouterLink>
            <RouterLink to="/labs/imagestopdf">이미지 PDF 만들기</RouterLink>
            <RouterLink to="/labs/sample">UI 샘플</RouterLink>
          </div>
        </div>
      </nav>
      <nav
        v-if="$route.path === '/'"
        class="section-nav"
        aria-label="경력기술서 목차"
      >
        <RouterLink :to="{ path: '/', hash: '#profile' }">
          <span>01</span>
          Profile
        </RouterLink>
        <RouterLink :to="{ path: '/', hash: '#skills' }">
          <span>02</span>
          Skills
        </RouterLink>
        <RouterLink :to="{ path: '/', hash: '#experience' }">
          <span>03</span>
          Experience
        </RouterLink>
        <RouterLink :to="{ path: '/', hash: '#education' }">
          <span>04</span>
          Education
        </RouterLink>
        <RouterLink :to="{ path: '/', hash: '#certifications' }">
          <span>05</span>
          Certifications
        </RouterLink>
      </nav>
      <nav
        v-if="$route.path === '/sideproject'"
        class="section-nav"
        aria-label="사이드 프로젝트 목차"
      >
        <RouterLink
          v-for="(project, index) in sideProjects"
          :key="project.id"
          :to="{ path: '/sideproject', hash: `#${project.id}` }"
        >
          <span>{{ String(index + 1).padStart(2, '0') }}</span>
          {{ project.name }}
        </RouterLink>
      </nav>
    </div>
    <p class="sidebar-caption">Updated 2026.12.29</p>
  </aside>
</template>

<script setup lang="ts">
import { AppIcon } from '@/shared/ui/icon'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { sideProjects } from '@/entities/side-project'
import { DarkModeToggle } from '@/features/toggle-theme'

const route = useRoute()
const isLabs = computed(() => route.path.startsWith('/labs/'))

const compactSidebar = window.matchMedia('(max-width: 760px)')
const menuButton = ref<HTMLButtonElement | null>(null)
const menuOpen = ref(false)
const labsOpen = ref(isLabs.value)

function dismissMenu() {
  if (!menuOpen.value) return
  menuOpen.value = false
  menuButton.value?.focus()
}

function handleLinkClick(event: MouseEvent) {
  if (event.target instanceof Element && event.target.closest('a')) dismissMenu()
}

function syncMenu() {
  menuOpen.value = false
  labsOpen.value = isLabs.value
}

onMounted(() => compactSidebar.addEventListener('change', syncMenu))
onBeforeUnmount(() => compactSidebar.removeEventListener('change', syncMenu))
watch(() => route.fullPath, syncMenu)
</script>
