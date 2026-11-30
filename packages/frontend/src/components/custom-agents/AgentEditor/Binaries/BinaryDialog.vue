<script setup lang="ts">
import Button from "primevue/button";
import Dialog from "primevue/dialog";
import InputText from "primevue/inputtext";
import Textarea from "primevue/textarea";
import { computed, ref, watch } from "vue";

import type { AgentEditorBinary } from "../useAgentEditorForm";

const visible = defineModel<boolean>("visible", { required: true });

const { existingPaths, binary = undefined } = defineProps<{
  existingPaths: string[];
  binary?: AgentEditorBinary;
}>();

const emit = defineEmits<{
  save: [binary: AgentEditorBinary];
}>();

const path = ref("");
const instructions = ref("");

const isEditing = computed(() => binary !== undefined);
const trimmedPath = computed(() => path.value.trim());
const isDuplicatePath = computed(
  () =>
    trimmedPath.value !== "" &&
    existingPaths.includes(trimmedPath.value) &&
    trimmedPath.value !== binary?.path
);
const canSave = computed(() => trimmedPath.value !== "" && !isDuplicatePath.value);
const hasPathError = computed(
  () => path.value !== "" && (trimmedPath.value === "" || isDuplicatePath.value)
);

watch(
  [visible, () => binary],
  ([isVisible]) => {
    if (!isVisible) return;
    path.value = binary?.path ?? "";
    instructions.value = binary?.instructions ?? "";
  },
  { immediate: true }
);

const handleSave = () => {
  if (!canSave.value) {
    return;
  }

  emit("save", {
    path: trimmedPath.value,
    instructions: instructions.value.trim(),
  });
  visible.value = false;
};
</script>

<template>
  <Dialog
    v-model:visible="visible"
    modal
    :header="isEditing ? 'Edit Binary' : 'Add Whitelisted Binary'"
    class="w-dialog-md">
    <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-2">
        <label
          for="binary-path"
          class="text-body font-medium text-fg-default">
          Binary Path
        </label>
        <InputText
          id="binary-path"
          v-model="path"
          placeholder="/usr/local/bin/ffuf"
          class="w-full font-mono text-caption"
          :invalid="hasPathError" />
        <p
          v-if="isDuplicatePath"
          class="text-caption text-fg-danger">
          This binary path already exists.
        </p>
        <p
          v-else
          class="text-caption text-fg-muted">
          Use an absolute path to the binary executable.
        </p>
      </div>

      <div class="flex flex-col">
        <label
          for="binary-instructions"
          class="text-body font-medium text-fg-default">
          Instructions
        </label>
        <p class="text-caption text-fg-muted mb-2">
          If no instructions are provided, the agent will try to figure out usage with the -h flag.
          Explain how to run the tool, what the input is, what output to expect, and any required
          resources like wordlists (include their paths).
        </p>
        <Textarea
          id="binary-instructions"
          v-model="instructions"
          placeholder="Example: input/output format, flags, required wordlist paths..."
          rows="6"
          class="w-full font-mono text-caption" />
      </div>
    </div>
    <template #footer>
      <Button
        label="Cancel"
        text
        severity="contrast"
        @click="visible = false" />
      <Button
        :label="isEditing ? 'Save' : 'Add'"
        :disabled="!canSave"
        @click="handleSave" />
    </template>
  </Dialog>
</template>
