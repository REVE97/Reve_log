<template>
  <component
    :is="icons[name]"
    class="app-icon"
    :size="size"
    :stroke-width="strokeWidth"
    aria-hidden="true"
    focusable="false"
  />
</template>

<script setup lang="ts">
import { icons, type IconName } from './icons'

const { name, size = 18, strokeWidth = 1.6 } = defineProps<{
  name: IconName
  size?: number
  strokeWidth?: number
}>()
</script>

<style scoped>
.app-icon {
  flex-shrink: 0;
  vertical-align: middle;
  pointer-events: none;
}
</style>
