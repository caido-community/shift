<script setup lang="ts">
import { useEventListener } from "@vueuse/core";
import { computed } from "vue";

import Content from "./Content.vue";

import { useAgentStore } from "@/stores/agent/store";
import { useUIStore } from "@/stores/ui";
import { useMouseDrag } from "@/utils/useMouseDrag";

const store = useAgentStore();
const uiStore = useUIStore();

const drawerStyle = computed(() => ({
  width: `${uiStore.drawerWidth}px`,
}));

useEventListener(window, "resize", () => uiStore.clampDrawerWidth());

const { isDragging: isResizing, start } = useMouseDrag();

const startResize = (event: MouseEvent) => {
  const startWidth = uiStore.drawerWidth;
  start(event, (deltaX) => uiStore.setDrawerWidth(startWidth - deltaX), "ew-resize");
};
</script>

<template>
  <!-- eslint-disable design/no-inline-style -- the offset measures Caido's top bar, which the drawer sits below, so it is not a design value -->
  <div
    v-if="uiStore.drawerVisible"
    class="fixed inset-0 z-50 pointer-events-none"
    style="margin-top: 3.5rem; height: calc(100vh - 3.5rem)">
    <!-- eslint-enable design/no-inline-style -->
    <div
      class="absolute top-0 right-0 bg-surface-raised pointer-events-auto h-full border-l border-t border-line-subtle"
      :style="drawerStyle">
      <div
        class="absolute left-0 top-0 h-full w-1 cursor-ew-resize hover:bg-fill-secondary/50 transition-colors z-10"
        :class="{ 'bg-fill-secondary/50': isResizing }"
        @mousedown="startResize" />
      <Content
        v-if="store.activeSession"
        :key="store.activeSession.id" />
      <div
        v-else-if="!store.isReady"
        class="flex flex-col items-center justify-center h-full gap-3 text-fg-muted">
        <i class="fas fa-circle-notch fa-spin text-title" />
        <span class="text-caption">Loading...</span>
      </div>
      <div
        v-else
        class="flex items-center justify-center h-full text-fg-muted">
        <div class="text-center">
          <i class="fas fa-folder-open icon-message mb-2" />
          <div class="text-heading">Session not found</div>
        </div>
      </div>
    </div>
  </div>
</template>
