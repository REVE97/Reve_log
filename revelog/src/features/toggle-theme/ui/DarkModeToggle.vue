<template>
  <button
    type="button"
    class="dark-mode-toggle"
    role="switch"
    aria-label="다크 모드"
    :aria-checked="isDarkMode"
    @click="toggleTheme"
  >
    <AppIcon :name="isDarkMode ? 'dark' : 'light'" />
    <span>Dark mode</span>
    <span class="theme-switch" aria-hidden="true"></span>
  </button>
</template>

<script setup lang="ts">
import { AppIcon } from '@/shared/ui/icon'
import { isDarkMode, toggleTheme } from '../model/theme'
</script>

<style scoped>
.dark-mode-toggle {
  order: 1;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 16px;
  padding: 8px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--color-text-secondary);
  font-size: 14px;
}

.dark-mode-toggle:hover {
  background: var(--color-surface-hover);
  color: var(--color-text);
}

.theme-switch {
  margin-left: auto;
  padding: 3px;
  width: 32px;
  border-radius: 12px;
  background: var(--color-text-muted);
}

.theme-switch::before {
  content: '';
  display: block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-surface);
}

[aria-checked='true'] .theme-switch {
  background: var(--color-secondary);
}

[aria-checked='true'] .theme-switch::before {
  transform: translateX(14px);
}

@media (prefers-reduced-motion: no-preference) {
  .theme-switch::before {
    transition: transform 160ms ease-out;
  }
}

@media (max-width: 760px) {
  .dark-mode-toggle {
    order: 0;
    margin: 0 0 0 auto;
    width: 40px;
    height: 40px;
    padding: 0;
  }

  .dark-mode-toggle span {
    display: none;
  }
}
</style>
