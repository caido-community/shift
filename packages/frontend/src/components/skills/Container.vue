<script setup lang="ts">
import Button from "primevue/button";
import Card from "primevue/card";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import Tag from "primevue/tag";

import { SkillDialog } from "./SkillDialog";
import { useSkills } from "./useSkills";

const {
  definitions,
  isLoading,
  hasDynamicSkills,
  dialog,
  isSaving,
  isRefreshing,
  openAddDialog,
  openEditDialog,
  closeDialog,
  handleSave,
  handleDelete,
  handleRefresh,
  getSkillContent,
} = useSkills();

const getTypeSeverity = (type: "static" | "dynamic") => {
  return type === "static" ? "secondary" : "info";
};

const getScopeSeverity = (scope: "global" | "project") => {
  return scope === "global" ? "success" : "warn";
};

const getAttachModeLabel = (attachMode: "always" | "on-demand" | undefined) => {
  return attachMode === "always" ? "Always" : "On-demand";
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
            <h2 class="text-body font-bold">Skills</h2>
            <p class="text-caption text-fg-muted">
              Provide specialized knowledge to your custom agents. When no custom agent is selected,
              all skills are used by default. Custom agents let you choose which skills to include.
            </p>
          </div>
          <div class="flex items-center gap-2">
            <Button
              v-if="hasDynamicSkills"
              v-tooltip.top="'Refresh dynamic skills'"
              icon="fas fa-sync-alt"
              severity="contrast"
              size="small"
              label="Refresh"
              :loading="isRefreshing"
              @click="handleRefresh" />
            <Button
              label="Add Skill"
              icon="fas fa-plus"
              size="small"
              @click="openAddDialog" />
          </div>
        </div>
      </template>
    </Card>

    <Card
      class="h-full min-h-0"
      :pt:body="{ class: 'h-full p-0' }"
      :pt:content="{ class: 'h-full overflow-hidden' }">
      <template #content>
        <div
          v-if="isLoading"
          class="flex items-center justify-center h-full">
          <i class="fas fa-spinner fa-spin text-title text-fg-muted"></i>
        </div>

        <div
          v-else-if="definitions.length === 0"
          class="flex flex-col items-center justify-center h-full text-center gap-4">
          <i class="fas fa-book icon-message text-fg-subtle"></i>
          <div class="flex flex-col gap-1">
            <h3 class="text-body font-bold text-fg-default">No Skills</h3>
            <p class="text-caption text-fg-muted">
              Create your first skill to enhance agent capabilities.
            </p>
          </div>
        </div>

        <DataTable
          v-else
          :value="definitions"
          data-key="id"
          scrollable
          scroll-height="flex"
          striped-rows
          class="h-full w-full [&_th]:border-t-0!"
          :pt:wrapper="{ class: 'h-full w-full' }"
          :pt:table="{ class: 'w-full align-top' }"
          :pt:tbody="{ class: 'align-top' }">
          <Column
            field="title"
            header="Name">
            <template #body="{ data }">
              <span class="font-medium">{{ data.title }}</span>
            </template>
          </Column>
          <Column
            field="type"
            header="Type"
            class="w-25">
            <template #body="{ data }">
              <Tag
                :value="data.type === 'static' ? 'Static' : 'Dynamic'"
                :severity="getTypeSeverity(data.type)" />
            </template>
          </Column>
          <Column
            field="scope"
            header="Scope"
            class="w-25">
            <template #body="{ data }">
              <Tag
                :value="data.scope === 'global' ? 'Global' : 'Project'"
                :severity="getScopeSeverity(data.scope)" />
            </template>
          </Column>
          <Column
            header="Load"
            class="w-25">
            <template #body="{ data }">
              <span class="text-caption text-fg-muted">
                {{ getAttachModeLabel(data.attachMode) }}
              </span>
            </template>
          </Column>
          <Column header="Source">
            <template #body="{ data }">
              <span
                v-if="data.type === 'dynamic'"
                class="text-caption text-fg-muted">
                {{ data.url }}
              </span>
              <span
                v-else
                class="text-caption text-fg-muted italic">
                Static content
              </span>
            </template>
          </Column>
          <Column
            header="Actions"
            class="w-25">
            <template #body="{ data }">
              <div class="flex items-center justify-end gap-1">
                <Button
                  v-tooltip.top="'Edit skill'"
                  icon="fas fa-edit"
                  severity="contrast"
                  size="small"
                  text
                  @click="openEditDialog(data)" />
                <Button
                  v-tooltip.left="'Delete skill'"
                  icon="fas fa-trash"
                  severity="danger"
                  size="small"
                  text
                  @click="handleDelete(data.id)" />
              </div>
            </template>
          </Column>
        </DataTable>
      </template>
    </Card>

    <SkillDialog
      :visible="dialog !== undefined"
      :skill="dialog?.skill"
      :skill-content="dialog?.skill !== undefined ? getSkillContent(dialog.skill.id) : ''"
      :saving="isSaving"
      @update:visible="!$event && closeDialog()"
      @save="handleSave" />
  </div>
</template>
