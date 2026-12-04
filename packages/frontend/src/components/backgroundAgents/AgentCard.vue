<script setup lang="ts">
import { useAgentCard } from "./useAgentCard";
import { useAgentCardLogs } from "./useAgentCardLogs";
import { useAgentCardResize } from "./useAgentCardResize";

import { formatToolDisplayText } from "@/agent/utils/formatting";
import { TextShimmer } from "@/components/common/TextShimmer";
import { type BackgroundAgent } from "@/stores/backgroundAgents";

const { agent } = defineProps<{
  agent: BackgroundAgent;
}>();

const {
  canCancel,
  isRunning,
  statusIconClass,
  expanded,
  toggleExpanded,
  cancelAgent,
  removeAgent,
  logTextClass,
} = useAgentCard(() => agent);
useAgentCardLogs(() => agent);
const { activeHandle, cardStyle, resizeCursorClass, startResize } = useAgentCardResize(expanded);
</script>

<template>
  <!-- eslint-disable design/no-arbitrary-value -- the size clamps to the viewport, which is a measurement rather than a design value -->
  <div
    ref="cardElement"
    class="relative shrink-0 w-[24rem] max-w-[calc(100vw-2rem)] overflow-hidden bg-surface-raised border border-line-subtle rounded p-2.5 flex flex-col gap-2 shift-fade-in"
    :class="resizeCursorClass"
    :style="cardStyle">
    <!-- eslint-enable design/no-arbitrary-value -->
    <div
      class="absolute left-0 top-0 z-20 h-3 w-3 cursor-ew-resize rounded-tl-md transition-colors hover:bg-fill-secondary/50"
      :class="{ 'bg-fill-secondary/50': activeHandle === 'top-left' }"
      @mousedown="startResize('top-left', $event)" />
    <div class="flex items-start justify-between gap-2">
      <button
        class="flex-1 text-left min-w-0"
        @click="toggleExpanded">
        <div class="flex items-center gap-2">
          <i :class="statusIconClass" />
          <TextShimmer
            v-if="isRunning"
            class="text-caption font-medium truncate">
            {{ agent.title }}
          </TextShimmer>
          <span
            v-else
            class="text-caption font-medium text-fg-default truncate">
            {{ agent.title }}
          </span>
          <i
            class="fas fa-chevron-down text-caption text-fg-muted transition-transform duration-150"
            :class="{ 'rotate-180': expanded }" />
        </div>
      </button>
      <div class="flex items-center gap-1">
        <button
          v-if="canCancel"
          class="h-6 w-6 rounded text-fg-muted hover:text-fg-default hover:bg-surface-hover"
          @click="cancelAgent">
          <i class="fas fa-stop text-caption" />
        </button>
        <button
          class="h-6 w-6 rounded text-fg-muted hover:text-fg-subtle hover:bg-surface-hover"
          @click="removeAgent">
          <i class="fas fa-times text-caption" />
        </button>
      </div>
    </div>

    <Transition name="shift-agent-expand">
      <div
        v-if="expanded"
        class="flex min-h-0 flex-1 flex-col gap-2">
        <div class="shrink-0 text-caption leading-5 text-fg-subtle line-clamp-3">
          {{ agent.task }}
        </div>
        <div
          v-if="agent.error !== undefined"
          class="shrink-0 text-caption font-mono leading-4 break-words rounded border border-error-700/40 bg-error-900/20 text-error-300 p-2">
          {{ agent.error }}
        </div>
        <div
          v-if="agent.logs.length > 0"
          ref="logsContainer"
          class="min-h-0 flex-1 overflow-y-auto shift-scrollbar scroll-smooth rounded border border-line-subtle/60 bg-surface-page/30 px-2.5 py-1.5">
          <div
            v-for="log in agent.logs"
            :key="log.id"
            class="shift-agent-log-enter min-w-0 truncate text-caption leading-6"
            :class="logTextClass(log)">
            <template
              v-for="(part, index) in log.parts"
              :key="index">
              <span :class="{ 'text-fg-muted': part.muted }">
                {{ formatToolDisplayText(part.text) }}
              </span>
            </template>
          </div>
        </div>
      </div>
    </Transition>
    <template v-if="expanded">
      <div
        class="absolute bottom-0 left-0 z-20 h-3 w-3 cursor-nesw-resize rounded-bl-md transition-colors hover:bg-fill-secondary/50"
        :class="{ 'bg-fill-secondary/50': activeHandle === 'bottom-left' }"
        @mousedown="startResize('bottom-left', $event)" />
      <div
        class="absolute bottom-0 right-0 z-20 h-3 w-3 cursor-ns-resize rounded-br-md transition-colors hover:bg-fill-secondary/50"
        :class="{ 'bg-fill-secondary/50': activeHandle === 'bottom-right' }"
        @mousedown="startResize('bottom-right', $event)" />
    </template>
  </div>
</template>
