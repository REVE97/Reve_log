<template>
  <div
    class="resume-workspace"
    :class="{ 'is-preview': preview }"
  >
    <DocumentToolbar
      v-model="preview"
      title="Resume"
      pdf="resume"
      filename="곽효재_경력기술서.pdf"
    />

    <article
      class="resume-document"
      aria-label="곽효재 경력기술서"
    >
      <section
        id="profile"
        class="profile-section"
        aria-labelledby="profile-heading"
      >
        <p class="section-label"><span aria-hidden="true">01</span> Profile</p>
        <div class="profile-layout">
          <div>
            <h1 id="profile-heading">{{ profile.name }}</h1>
            <p class="profile-position">{{ profile.position }}</p>
            <p class="profile-birthday">{{ profile.birthday }}</p>
          </div>
          <address class="profile-contact">
            <a :href="`mailto:${profile.email}`">
              <AppIcon name="email" :size="16" />
              {{ profile.email }}
            </a>
            <a
              :href="profile.github"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="@/shared/assets/github_clear.svg"
                alt=""
              />
              github.com/REVE97
              <AppIcon name="external-arrow" class="external-arrow" :size="14" />
            </a>
          </address>
        </div>
      </section>

      <section
        id="skills"
        class="skills-section"
        aria-labelledby="skills-heading"
      >
        <div class="section-heading">
          <h2
            id="skills-heading"
            class="section-label"
          >
            <span aria-hidden="true">02</span> Skills
          </h2>
        </div>
        <div
          class="profile-skills"
          aria-label="기술 스택"
        >
          <span
            v-for="skill in profile.skills"
            :key="skill"
            class="skill-tag"
          >
            {{ skill }}
          </span>
        </div>
      </section>

      <section
        id="experience"
        class="experience-section"
        aria-labelledby="experience-heading"
      >
        <div class="section-heading">
          <h2
            id="experience-heading"
            class="section-label"
          >
            <span aria-hidden="true">03</span> Experience
          </h2>
        </div>
        <section
          v-for="company in experience"
          :key="company.id"
          class="company-section"
          :aria-labelledby="company.id"
        >
          <header class="company-header">
            <h3 :id="company.id">
              <a
                :href="company.url"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ company.name }}
                <AppIcon name="external-arrow" class="external-arrow" :size="14" />
              </a>
            </h3>
            <p>{{ company.team }}</p>
            <p class="company-period">{{ company.period }}</p>
          </header>
          <div class="project-list">
            <section
              v-for="project in company.projects"
              :key="project.id"
              class="project-entry"
              :aria-labelledby="project.id"
            >
              <p class="project-period">{{ project.period }}</p>
              <div class="project-content">
                <h4 :id="project.id">
                  <a
                    v-if="project.url"
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {{ project.title }}
                    <AppIcon name="external-arrow" class="external-arrow" :size="14" />
                  </a>
                  <template v-else>{{ project.title }}</template>
                </h4>
                <p class="project-summary">{{ project.summary }}</p>
                <ul class="project-details">
                  <li
                    v-for="detail in project.details"
                    :key="detail"
                  >
                    {{ detail }}
                  </li>
                </ul>
                <div
                  v-if="project.links"
                  class="project-links"
                >
                  <a
                    v-for="link in project.links"
                    :key="link.url"
                    :href="link.url"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {{ link.label }}
                    <AppIcon name="external-arrow" class="external-arrow" :size="14" />
                  </a>
                </div>
                <div
                  v-if="project.outcome"
                  class="project-outcome"
                >
                  <strong>{{ project.outcome.value }}</strong>
                  <span>{{ project.outcome.label }}</span>
                </div>
                <div
                  class="project-skills"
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
              </div>
            </section>
          </div>
        </section>
      </section>

      <div class="qualifications-grid">
        <section
          id="education"
          aria-labelledby="education-heading"
        >
          <div class="section-heading">
            <h2
              id="education-heading"
              class="section-label"
            >
              <span aria-hidden="true">04</span> Education
            </h2>
          </div>
          <article
            v-for="item in education"
            :key="item.id"
            class="qualification-card"
          >
            <div class="qualification-card-header">
              <h3>{{ item.school }}</h3>
              <span class="qualification-badge">{{ item.status }}</span>
            </div>
            <p class="qualification-detail">{{ item.major }} · {{ item.degree }}</p>
            <p class="qualification-period">{{ item.period }}</p>
          </article>
        </section>

        <section
          id="certifications"
          aria-labelledby="certifications-heading"
        >
          <div class="section-heading">
            <h2
              id="certifications-heading"
              class="section-label"
            >
              <span aria-hidden="true">05</span> Certifications
            </h2>
          </div>
          <article
            v-for="item in certifications"
            :key="item.id"
            class="qualification-card"
          >
            <div class="qualification-card-header">
              <h3>{{ item.name }}</h3>
              <span class="qualification-badge">취득</span>
            </div>
            <p class="qualification-detail">{{ item.issuer }}</p>
            <p class="qualification-period">{{ item.date }}</p>
          </article>
        </section>
      </div>

      <footer class="document-footer">
        <span>REVE / Career</span>
        <span>{{ profile.name }} · 경력기술서</span>
      </footer>
    </article>
  </div>
</template>

<script setup lang="ts">
import { AppIcon } from '@/shared/ui/icon'
import { ref } from 'vue'
import { DocumentToolbar } from '@/features/export-pdf'
import { certifications, education, experience, profile } from '../model/resume'

const preview = ref(false)
</script>
