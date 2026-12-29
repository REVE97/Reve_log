<template>
  <article
    :id="project.id"
    class="case-study"
    :aria-labelledby="`${project.id}-title`"
  >
    <header class="case-header">
      <p class="section-label">
        <span>{{ String(index + 1).padStart(2, '0') }}</span> Side Project
      </p>
      <h2
        :id="`${project.id}-title`"
        class="case-title"
      >
        {{ project.name }}
      </h2>
      <p class="case-subtitle">{{ project.subtitle }}</p>
      <p class="case-period">{{ project.period }}</p>
      <div class="case-meta">
        <div
          class="case-tags"
          aria-label="사용 기술"
        >
          <span
            v-for="skill in project.skills"
            :key="skill"
            class="skill-tag"
          >
            {{ skill }}
          </span>
        </div>
        <a
          :href="project.github"
          class="case-repository"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ project.github.replace('https://', '') }}
          <AppIcon name="external-arrow" class="external-arrow" :size="14" />
        </a>
      </div>
    </header>

    <div
      v-if="project.screens"
      class="case-gallery"
      aria-label="서비스 화면"
    >
      <figure
        v-for="screen in project.screens"
        :key="screen.src"
        class="case-screen"
      >
        <a
          :href="screen.src"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${project.name} ${screen.label} 원본 이미지 (새 탭)`"
        >
          <img
            :src="screen.src"
            :alt="`${project.name} ${screen.label} 화면`"
          />
        </a>
        <figcaption>{{ screen.label }}</figcaption>
      </figure>
    </div>
    <figure
      v-else-if="project.showcase"
      class="case-showcase"
    >
      <img
        :src="project.showcase.src"
        :alt="project.showcase.label"
      />
      <figcaption>{{ project.showcase.label }}</figcaption>
    </figure>

    <section
      class="case-section"
      :aria-labelledby="`${project.id}-overview`"
    >
      <h3
        :id="`${project.id}-overview`"
        class="case-section-title"
      >
        <span>01</span>
        Overview
      </h3>
      <div class="case-overview">
        <p
          v-for="paragraph in project.overview"
          :key="paragraph"
        >
          {{ paragraph }}
        </p>
        <p
          v-if="project.overviewHighlight"
          class="case-overview-highlight"
        >
          {{ project.overviewHighlight }}
        </p>
      </div>
    </section>

    <section
      v-if="project.demo"
      class="case-demo"
      :aria-labelledby="`${project.id}-demo`"
    >
      <a
        :href="project.demo.url"
        class="case-demo-qr"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`${project.name} 체험 사이트 열기 (새 탭)`"
      >
        <img
          :src="project.demo.qrCode"
          :alt="`${project.name} 체험 사이트 QR 코드`"
          width="450"
          height="450"
        />
      </a>

      <div class="case-demo-content">
        <h3 :id="`${project.id}-demo`">테스트 계정</h3>

        <dl class="case-demo-credentials">
          <div>
            <dt>ID</dt>
            <dd>{{ project.demo.username }}</dd>
          </div>
          <div>
            <dt>PW</dt>
            <dd>{{ project.demo.password }}</dd>
          </div>
        </dl>

        <a
          :href="project.demo.url"
          class="case-demo-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ project.demo.url.replace('https://', '') }}
          <AppIcon name="external-arrow" class="external-arrow" :size="14" />
        </a>
      </div>
    </section>

    <section
      class="case-section case-section-stacked"
      :aria-labelledby="`${project.id}-features`"
    >
      <h3
        :id="`${project.id}-features`"
        class="case-section-title"
      >
        <span>02</span>
        Key features
      </h3>
      <div class="case-features">
        <div
          v-for="feature in project.features"
          :key="feature.title"
          class="case-feature"
        >
          <h4>
            <AppIcon :name="feature.icon" />
            {{ feature.title }}
          </h4>
          <p>{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <section
      class="case-section case-section-stacked"
      :aria-labelledby="`${project.id}-implementation`"
    >
      <h3
        :id="`${project.id}-implementation`"
        class="case-section-title"
      >
        <span>03</span>
        Implementation
      </h3>
      <div class="case-implementation">
        <div
          v-for="item in project.implementation"
          :key="item.title"
          class="case-implementation-row"
        >
          <h4>
            <AppIcon :name="item.icon" />
            {{ item.title }}
          </h4>
          <ul>
            <li
              v-for="detail in item.details"
              :key="detail"
            >
              {{ detail }}
            </li>
          </ul>
        </div>
      </div>
    </section>
  </article>
</template>

<script setup lang="ts">
import { AppIcon } from '@/shared/ui/icon'
import type { SideProject } from '@/entities/side-project'

defineProps<{ project: SideProject; index: number }>()
</script>
