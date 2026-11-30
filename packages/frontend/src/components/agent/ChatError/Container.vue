<script setup lang="ts">
import Button from "primevue/button";

import { useError } from "./useError";

const { message, retry, copyTrace } = useError();
</script>

<template>
  <div class="bg-surface-page/70 border-t border-line-subtle animate-fade-in">
    <div class="flex items-center justify-between p-3 bg-surface-page border-b border-line-subtle">
      <div class="flex items-center gap-2">
        <i class="fas fa-exclamation-triangle text-fg-danger text-caption" />
        <span class="text-fg-danger font-mono text-caption font-medium">Error</span>
      </div>
      <div class="flex items-center">
        <Button
          label="Copy Trace"
          text
          icon="fas fa-copy"
          size="small"
          severity="info"
          class="text-caption"
          @click="copyTrace" />
        <Button
          label="Retry"
          icon="fas fa-redo"
          text
          size="small"
          severity="contrast"
          class="text-caption"
          @click="retry" />
      </div>
    </div>

    <div class="p-4 max-h-40 overflow-y-auto">
      <pre
        class="text-fg-muted text-caption font-mono leading-5 whitespace-pre-wrap break-words m-0 select-text"
        >{{ message }}</pre
      >
    </div>
  </div>
</template>
