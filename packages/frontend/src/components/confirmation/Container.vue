<script setup lang="ts">
import Textarea from "primevue/textarea";

const { content, onConfirm } = defineProps<{
  fileName: string;
  content: string;
  onConfirm: (content: string) => void;
}>();

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    handleConfirm();
  }
};

const handleConfirm = () => {
  onConfirm(content);
};
</script>

<template>
  <div
    class="flex flex-col gap-2 h-62.5 w-dialog-sm items-end"
    @keydown="handleKeydown">
    <Textarea
      :value="content"
      readonly
      class="flex-1 w-full" />
    <button
      class="bg-fill-primary border border-fill-primary rounded cursor-pointer text-fg-strong px-4 py-2"
      @click="handleConfirm">
      Confirm (Ctrl+Enter)
    </button>
  </div>
</template>
