<script setup lang="ts">
import Button from "primevue/button";
import Card from "primevue/card";
import Checkbox from "primevue/checkbox";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import Textarea from "primevue/textarea";
import { computed } from "vue";

import { useLearnings } from "./useLearnings";

const {
  entries,
  selectedIndexes,
  newLearning,
  isAdding,
  allSelected,
  draftOf,
  setDraft,
  isPending,
  isSelected,
  commitLearning,
  addLearning,
  toggleSelected,
  toggleSelectAll,
  removeLearnings,
  clearAll,
} = useLearnings();

const rows = computed(() => entries.value.map((_, index) => ({ index })));

const isSaveShortcut = (event: KeyboardEvent) =>
  event.key === "Enter" && (event.metaKey || event.ctrlKey);

const handleEditorKeydown = (event: KeyboardEvent, index: number) => {
  if (!isSaveShortcut(event)) return;
  event.preventDefault();
  void commitLearning(index);
};

const handleNewLearningKeydown = (event: KeyboardEvent) => {
  if (!isSaveShortcut(event)) return;
  event.preventDefault();
  void addLearning();
};
</script>

<template>
  <div class="flex flex-col h-full gap-1">
    <Card
      class="h-fit"
      :pt:body="{ class: 'p-4' }">
      <template #content>
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-body font-bold">Learnings</h2>
            <p class="text-caption text-fg-muted">
              Manage project-scoped learnings to share durable insights, IDs, and notes with your
              agents.
            </p>
          </div>
          <div class="flex gap-2">
            <Button
              icon="fas fa-trash"
              label="Delete Selected"
              severity="danger"
              size="small"
              outlined
              :disabled="selectedIndexes.length === 0"
              @click="removeLearnings(selectedIndexes)" />
            <Button
              icon="fas fa-broom"
              label="Clear All"
              severity="danger"
              size="small"
              outlined
              :disabled="entries.length === 0"
              @click="clearAll" />
          </div>
        </div>
      </template>
    </Card>

    <Card
      class="h-full min-h-0"
      :pt:body="{ class: 'h-full p-0' }"
      :pt:content="{ class: 'h-full overflow-hidden' }">
      <template #content>
        <div class="flex flex-col h-full overflow-hidden">
          <div class="flex items-center justify-between gap-2 p-4 pb-0">
            <div class="text-caption text-fg-muted">
              {{ rows.length }} learning{{ rows.length === 1 ? "" : "s" }} stored for this project.
            </div>
          </div>

          <div class="flex-1 overflow-hidden p-4">
            <div
              v-if="rows.length === 0"
              class="flex flex-col items-center justify-center h-full text-center gap-4 p-6 border border-dashed border-line-subtle rounded">
              <i class="fas fa-lightbulb icon-message text-fg-subtle"></i>
              <div class="flex flex-col gap-1">
                <h3 class="text-body font-bold text-fg-default">No learnings yet</h3>
                <p class="text-caption text-fg-muted">
                  Capture your first learning below to help the agents remember important context.
                </p>
              </div>
            </div>

            <DataTable
              v-else
              :value="rows"
              data-key="index"
              scrollable
              scroll-height="100%"
              striped-rows
              class="h-full w-full [&_th]:border-t-0!"
              :pt:wrapper="{ class: 'h-full w-full' }"
              :pt:table="{ class: 'h-full w-full align-top' }">
              <Column class="w-12">
                <template #header>
                  <Checkbox
                    binary
                    :model-value="allSelected"
                    aria-label="Toggle select all learnings"
                    @click.stop="toggleSelectAll" />
                </template>
                <template #body="{ data }">
                  <Checkbox
                    binary
                    :model-value="isSelected(data.index)"
                    :disabled="isPending(data.index)"
                    aria-label="Toggle learning selection"
                    @click.stop="toggleSelected(data.index)" />
                </template>
              </Column>
              <Column
                header="Learning"
                class="flex-1">
                <template #body="{ data }">
                  <div class="flex flex-col gap-1">
                    <Textarea
                      :model-value="draftOf(data.index)"
                      auto-resize
                      rows="3"
                      class="w-full text-caption"
                      placeholder="Update learning..."
                      :disabled="isPending(data.index)"
                      @update:model-value="setDraft(data.index, $event ?? '')"
                      @blur="commitLearning(data.index)"
                      @keydown="handleEditorKeydown($event, data.index)" />
                    <span class="text-caption text-fg-muted">
                      Press Ctrl+Enter (or Cmd+Enter) to save without leaving the field.
                    </span>
                  </div>
                </template>
              </Column>
              <Column
                header="Actions"
                class="w-16 text-right">
                <template #body="{ data }">
                  <Button
                    icon="fas fa-trash"
                    severity="danger"
                    size="small"
                    text
                    :disabled="isPending(data.index)"
                    @click="removeLearnings([data.index])" />
                </template>
              </Column>
            </DataTable>
          </div>

          <div class="p-4 pt-0">
            <div class="flex flex-col gap-3 border border-line-subtle rounded p-4">
              <label class="text-caption font-medium text-fg-default">Add Learning</label>
              <Textarea
                v-model="newLearning"
                auto-resize
                rows="4"
                placeholder="Paste IDs, tokens, URLs, or other durable notes here..."
                class="w-full"
                :disabled="isAdding"
                @keydown="handleNewLearningKeydown" />
              <div class="flex justify-end">
                <Button
                  icon="fas fa-plus"
                  label="Add Learning"
                  size="small"
                  :loading="isAdding"
                  :disabled="newLearning.trim().length === 0 || isAdding"
                  @click="addLearning" />
              </div>
            </div>
          </div>
        </div>
      </template>
    </Card>
  </div>
</template>
