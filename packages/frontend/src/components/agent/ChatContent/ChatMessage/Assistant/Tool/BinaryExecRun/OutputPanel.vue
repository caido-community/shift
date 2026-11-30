<script setup lang="ts">
import { type BinaryStream } from "./useBinaryOutput";

const { streams } = defineProps<{ streams: BinaryStream[] }>();

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}
</script>

<template>
  <div class="mt-1.5 rounded border border-line-subtle bg-surface-page/50 overflow-hidden">
    <div
      v-if="streams.length === 0"
      class="text-caption text-fg-muted py-1">
      No output captured
    </div>

    <div
      v-for="stream in streams"
      :key="stream.name"
      class="border-b border-line-subtle/30 last:border-b-0">
      <div
        v-if="streams.length > 1 || stream.name === 'stderr'"
        class="px-2.5 pt-1.5 pb-0.5 text-caption text-fg-muted uppercase font-medium">
        {{ stream.name }}
        <span v-if="stream.truncated"> (truncated, {{ formatBytes(stream.bytes) }}) </span>
      </div>
      <div
        v-else-if="stream.truncated"
        class="px-2.5 pt-1.5 pb-0.5 text-caption text-fg-muted">
        truncated ({{ formatBytes(stream.bytes) }})
      </div>
      <pre
        class="max-h-48 overflow-y-auto custom-scrollbar px-2.5 py-1.5 text-fg-subtle text-caption font-mono whitespace-pre-wrap break-words m-0 select-text"
        >{{ stream.text }}</pre
      >
    </div>
  </div>
</template>
