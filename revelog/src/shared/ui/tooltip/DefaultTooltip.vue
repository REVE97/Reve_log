<template>
  <button
    ref="trigger"
    type="button"
    class="default-tooltip"
    :aria-label="label"
    :aria-describedby="tooltipId"
    @mouseenter="showTooltip"
    @mouseleave="scheduleHide"
    @focus="showTooltip"
    @blur="scheduleHide"
    @click="showTooltip"
  >
    <AppIcon name="help" :size="20" />
  </button>

  <!-- 툴팁 내용 -->
  <Teleport to="body">
    <div
      v-show="visible"
      :id="tooltipId"
      ref="popup"
      role="tooltip"
      class="default-tooltip-content"
      :style="position"
      @mouseenter="cancelHide"
      @mouseleave="scheduleHide"
    >
      {{ content }}
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { AppIcon } from '@/shared/ui/icon'

defineProps({
  content: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: '도움말',
  },
})

const tooltipId = useId()
const trigger = ref<HTMLElement | null>(null)
const popup = ref<HTMLElement | null>(null)
const visible = ref(false)
const position = ref({})
let hideTimer: number | undefined

function cancelHide() {
  window.clearTimeout(hideTimer)
}

function updatePosition() {
  if (!visible.value || !trigger.value || !popup.value) return

  const anchor = trigger.value.getBoundingClientRect()
  const panel = popup.value.getBoundingClientRect()
  const margin = 16
  const gap = 10
  const left = Math.max(
    margin,
    Math.min(
      anchor.left + anchor.width / 2 - panel.width / 2,
      document.documentElement.clientWidth - panel.width - margin,
    ),
  )
  const below = anchor.bottom + gap
  const top = below + panel.height <= window.innerHeight - margin
    ? below
    : Math.max(margin, anchor.top - panel.height - gap)
  const arrowLeft = Math.max(
    12,
    Math.min(anchor.left + anchor.width / 2 - left, panel.width - 12),
  )

  position.value = {
    left: `${left}px`,
    top: `${top}px`,
    '--tooltip-arrow-left': `${arrowLeft}px`,
    '--tooltip-arrow-top': top === below ? '-4px' : 'calc(100% - 4px)',
  }
}

async function showTooltip() {
  cancelHide()
  visible.value = true
  await nextTick()
  updatePosition()
}

function hideTooltip() {
  cancelHide()
  visible.value = false
}

function scheduleHide() {
  cancelHide()
  hideTimer = window.setTimeout(() => {
    if (document.activeElement !== trigger.value) hideTooltip()
  }, 150)
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') hideTooltip()
}

function handleOutsidePointer(event: PointerEvent) {
  if (!(event.target instanceof Node)) return
  if (!trigger.value?.contains(event.target) && !popup.value?.contains(event.target)) {
    hideTooltip()
  }
}

onMounted(() => {
  window.addEventListener('resize', updatePosition)
  window.addEventListener('scroll', updatePosition, true)
  document.addEventListener('keydown', handleKeydown)
  document.addEventListener('pointerdown', handleOutsidePointer)
})

onBeforeUnmount(() => {
  cancelHide()
  window.removeEventListener('resize', updatePosition)
  window.removeEventListener('scroll', updatePosition, true)
  document.removeEventListener('keydown', handleKeydown)
  document.removeEventListener('pointerdown', handleOutsidePointer)
})
</script>

<style scoped>
.default-tooltip {
  display: inline-flex;
  flex: 0 0 32px;
  align-items: center;
  justify-content: center;
  align-self: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--color-text-muted);
}

.default-tooltip:hover,
.default-tooltip:focus-visible {
  background: var(--color-surface-inset);
  color: var(--color-secondary);
}

.default-tooltip-content {
  position: fixed;
  z-index: 1000;
  width: max-content;
  max-width: min(280px, calc(100vw - 32px));
  padding: 12px 14px;
  border: 1px solid var(--color-border-accent);
  border-radius: 6px;
  background: var(--color-action-bg, var(--color-heading));
  color: var(--color-on-accent);
  box-shadow: 0 6px 18px var(--color-shadow-overlay);
  font-size: 12px;
  line-height: 1.7;
  text-align: left;
  white-space: pre-line;
  overflow-wrap: anywhere;
}

.default-tooltip-content::before {
  position: absolute;
  top: var(--tooltip-arrow-top);
  left: var(--tooltip-arrow-left);
  width: 8px;
  height: 8px;
  background: inherit;
  content: '';
  transform: translateX(-50%) rotate(45deg);
}

@media print {
  .default-tooltip,
  .default-tooltip-content {
    display: none !important;
  }
}
</style>
