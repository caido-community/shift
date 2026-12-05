<script setup lang="ts">
import type { ShiftMessage } from "shared";
import { computed, ref } from "vue";

import { useUserMessage } from "./useMessage";

import { Confirmation } from "@/components/common/Confirmation";

const { message } = defineProps<{
  message: ShiftMessage & { role: "user" };
}>();

const { editMessage, revertToSnapshot, hasSnapshot, isGenerating } = useUserMessage();

const canRevert = computed(() => hasSnapshot(message.id) && !isGenerating.value);
const showRevertDialog = ref(false);

function handleEdit() {
  if (isGenerating.value) {
    return;
  }
  editMessage(message);
}

function handleRevert() {
  if (!canRevert.value) {
    return;
  }
  showRevertDialog.value = true;
}

function handleRevertConfirm() {
  revertToSnapshot(message.id);
}
</script>

<template>
  <div
    class="group relative max-h-64 overflow-y-auto p-3 rounded bg-surface-page border border-line-subtle transition-colors duration-100 select-text"
    :class="{ 'cursor-pointer hover:!border-line-strong': !isGenerating }"
    @dblclick="handleEdit">
    <div
      class="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:!opacity-100 transition-opacity duration-150">
      <button
        v-if="!isGenerating"
        type="button"
        class="p-1 text-fg-muted hover:!text-fg-subtle hover:bg-surface-raised transition-colors duration-150 rounded"
        title="Edit and resend"
        @click.stop="handleEdit">
        <i class="fas fa-pen text-caption" />
      </button>
      <button
        v-if="canRevert"
        type="button"
        class="p-1 text-fg-muted hover:!text-fg-subtle hover:bg-surface-raised transition-colors duration-150 rounded"
        title="Revert to this point"
        @click.stop="handleRevert">
        <i class="fas fa-undo text-caption" />
      </button>
    </div>
    <div
      v-for="(part, index) in message.parts"
      :key="index"
      class="text-fg-default font-mono"
      :class="{ 'opacity-80': isGenerating }">
      <span v-if="part && part.type === 'text'">{{ part?.text ?? "" }}</span>
    </div>
  </div>
  <Confirmation
    v-model:visible="showRevertDialog"
    title="Restore Request State"
    message="This will restore the HTTP request to its state when this message was sent. All subsequent chat messages will be lost."
    @confirm="handleRevertConfirm" />
</template>
