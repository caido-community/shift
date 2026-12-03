<script setup lang="ts">
import Button from "primevue/button";
import Card from "primevue/card";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import Tag from "primevue/tag";

import { AgentEditor } from "./AgentEditor";
import { useCustomAgents } from "./useCustomAgents";

const { definitions, isLoading, form, openForm, closeForm, handleAdd, handleUpdate, handleDelete } =
  useCustomAgents();

const availabilitySeverityByScope = {
  global: "success",
  project: "warn",
} as const;

const getAvailabilitySeverity = (scope: "global" | "project") => {
  return availabilitySeverityByScope[scope];
};
</script>

<template>
  <AgentEditor
    v-if="form !== undefined"
    :agent="form.agent"
    @save="handleAdd"
    @update="handleUpdate"
    @cancel="closeForm" />

  <div
    v-else
    class="flex flex-col h-full gap-1">
    <Card
      class="h-fit"
      :pt:body="{ class: 'p-4' }">
      <template #content>
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-body font-bold">Agents</h2>
            <p class="text-caption text-fg-muted">
              Create custom agents with bundled skills, workflows, binaries, and instructions.
            </p>
          </div>
          <div class="flex items-center gap-2">
            <Button
              label="Add Agent"
              icon="fas fa-plus"
              size="small"
              @click="openForm()" />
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
          <i class="fas fa-robot icon-message text-fg-subtle"></i>
          <div class="flex flex-col gap-1">
            <h3 class="text-body font-bold text-fg-default">No Agents</h3>
            <p class="text-caption text-fg-muted">
              Create your first agent to bundle skills and workflows together.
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
            field="name"
            header="Name">
            <template #body="{ data }">
              <div class="flex flex-col gap-0.5">
                <span class="font-medium">{{ data.name }}</span>
                <span
                  v-if="data.description"
                  class="text-caption text-fg-muted">
                  {{ data.description }}
                </span>
              </div>
            </template>
          </Column>
          <Column
            header="Skills"
            class="w-20">
            <template #body="{ data }">
              <span class="text-caption text-fg-muted">{{ data.skillIds.length }}</span>
            </template>
          </Column>
          <Column
            header="Workflows"
            class="w-25">
            <template #body="{ data }">
              <span class="text-caption text-fg-muted">
                {{ data.allowedWorkflowIds === undefined ? "All" : data.allowedWorkflowIds.length }}
              </span>
            </template>
          </Column>
          <Column
            header="Binaries"
            class="w-22.5">
            <template #body="{ data }">
              <span class="text-caption text-fg-muted">
                {{ data.allowedBinaries?.length ?? 0 }}
              </span>
            </template>
          </Column>
          <Column
            field="scope"
            header="Availability"
            class="w-25">
            <template #body="{ data }">
              <Tag
                :value="data.scope === 'global' ? 'Global' : 'Project'"
                :severity="getAvailabilitySeverity(data.scope)" />
            </template>
          </Column>
          <Column
            header="Actions"
            class="w-25">
            <template #body="{ data }">
              <div class="flex items-center justify-end gap-1">
                <Button
                  v-tooltip.top="'Edit agent'"
                  icon="fas fa-edit"
                  severity="contrast"
                  size="small"
                  text
                  @click="openForm(data)" />
                <Button
                  v-tooltip.left="'Delete agent'"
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
  </div>
</template>
