<script setup lang="ts">
import Button from "primevue/button";
import Checkbox from "primevue/checkbox";
import Popover from "primevue/popover";
import Select from "primevue/select";
import { ref } from "vue";

import type { LaunchDialogProps } from "./types";
import { useLaunchDialog } from "./useLaunchDialog";

import { ModelSelector } from "@/components/agent/ChatInput/ModelSelector";
import { AGENT_MODES } from "@/components/agent/modes";

const { sessionId, onConfirm, onCancel, initialSkillIds, initialCustomAgentId } =
  defineProps<LaunchDialogProps>();

const {
  instructions,
  mode,
  selectedModel,
  selectedCustomAgentId,
  hasAgent,
  hasAgentOptions,
  availableModels,
  skillOptions,
  agentOptions,
  isSkillSelected,
  toggleSkill,
  selectAgent,
  openAgentsPage,
  handleConfirm,
} = useLaunchDialog({
  sessionId,
  onConfirm,
  onCancel,
  initialSkillIds,
  initialCustomAgentId,
});

const launchShortcut = navigator.userAgent.includes("Mac") ? "⌘↵" : "Ctrl↵";

const skillsPopoverRef = ref<InstanceType<typeof Popover>>();
const onToggleSkillsPopover = (event: MouseEvent) => {
  skillsPopoverRef.value?.toggle(event);
};

const handleAgentChange = (value: string | undefined) => {
  selectAgent(value === "" ? undefined : value);
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    handleConfirm();
  }
};
</script>

<template>
  <div
    class="flex w-130 flex-col gap-5"
    @keydown="handleKeydown">
    <div class="flex gap-3">
      <section class="flex w-50 shrink-0 flex-col gap-2">
        <label class="text-caption font-medium text-fg-default">Model</label>
        <div class="flex h-8.5 items-center rounded border border-line-subtle bg-surface-page px-1">
          <ModelSelector
            v-model="selectedModel"
            :models="availableModels"
            direction="down"
            class="w-full [&>button:first-child]:flex-1 [&>button:first-child]:justify-between [&>div:last-child]:!z-shift-menu" />
        </div>
      </section>

      <section class="flex flex-1 flex-col gap-2">
        <label class="text-caption font-medium text-fg-default">Mode</label>
        <div class="flex h-8.5 rounded border border-line-subtle bg-surface-page p-0.75">
          <button
            v-for="m in AGENT_MODES"
            :key="m.value"
            v-tooltip.top="m.description"
            type="button"
            :class="[
              'flex flex-1 items-center justify-center gap-1.5 rounded text-body transition-colors',
              mode === m.value
                ? 'bg-surface-selected text-fg-strong'
                : 'text-fg-muted hover:text-fg-default',
            ]"
            @click="mode = m.value">
            <i :class="[m.icon, 'text-caption']" />
            {{ m.label }}
          </button>
        </div>
      </section>
    </div>

    <section class="flex flex-col gap-2">
      <label class="text-caption font-medium text-fg-default">Custom agent</label>
      <Select
        v-if="hasAgentOptions"
        :model-value="selectedCustomAgentId ?? ''"
        :options="[
          { label: 'No custom agent', value: '' },
          ...agentOptions.map((a) => ({ label: a.name, value: a.id })),
        ]"
        option-label="label"
        option-value="value"
        placeholder="Select custom agent..."
        class="w-full"
        overlay-class="!z-shift-menu overflow-hidden rounded border border-line-subtle bg-surface-raised text-fg-strong"
        @update:model-value="handleAgentChange" />
      <div
        v-else
        class="flex items-start gap-3 rounded border border-line-subtle bg-surface-raised/50 p-3">
        <div
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-surface-hover text-fg-subtle">
          <i class="fas fa-robot text-caption" />
        </div>
        <div class="flex min-w-0 flex-1 flex-col gap-2">
          <div class="flex flex-col gap-0.5">
            <span class="text-caption font-medium text-fg-default">No custom agents yet</span>
            <span class="text-caption text-fg-muted">
              Create custom agents in Shift Agents to bundle skills, workflows, binaries, and
              instructions for future launches.
            </span>
          </div>
          <Button
            class="w-fit"
            icon="fas fa-arrow-up-right-from-square"
            label="Open Custom Agents"
            severity="contrast"
            size="small"
            outlined
            @click="openAgentsPage" />
        </div>
      </div>
    </section>

    <section
      v-if="!hasAgent"
      class="flex flex-col gap-2">
      <label class="text-caption font-medium text-fg-default">Skills</label>

      <div
        class="flex min-h-10.5 flex-wrap items-center gap-2 rounded border border-line-subtle bg-surface-raised px-3 py-2">
        <div
          v-for="skill in skillOptions.filter((s) => isSkillSelected(s.id))"
          :key="skill.id"
          class="flex items-center gap-1.5 rounded border border-line-default bg-surface-hover px-2 py-1 font-mono text-caption text-fg-default">
          {{ skill.title }}
          <i
            class="fas fa-times cursor-pointer text-fg-muted transition-colors hover:text-fg-strong"
            @click="toggleSkill(skill.id)" />
        </div>

        <button
          class="flex h-6 w-6 items-center justify-center rounded text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg-default"
          @click="onToggleSkillsPopover">
          <i class="fas fa-plus text-caption" />
        </button>

        <Popover
          id="launch-dialog-skills-popover"
          ref="skillsPopoverRef"
          position="bottom"
          :pt:root="{
            class: 'bg-surface-raised border border-line-subtle rounded !z-shift-menu',
          }"
          :pt:content="{ class: 'p-1 rounded' }">
          <div class="flex w-fit min-w-50 flex-col gap-1.5">
            <div class="max-h-64 overflow-y-auto">
              <div
                v-for="skill in skillOptions"
                :key="skill.id"
                class="flex cursor-pointer items-center gap-2 rounded px-1.5 py-1 hover:bg-surface-hover"
                @click="toggleSkill(skill.id)">
                <Checkbox
                  :model-value="isSkillSelected(skill.id)"
                  binary
                  size="small"
                  @click.stop
                  @update:model-value="toggleSkill(skill.id)" />
                <span class="flex-1 truncate font-mono text-caption text-fg-default">
                  {{ skill.title }}
                </span>
              </div>
              <div
                v-if="skillOptions.length === 0"
                class="p-2 text-caption text-fg-muted">
                No skills available
              </div>
            </div>
          </div>
        </Popover>
      </div>
    </section>

    <section class="flex flex-col gap-2">
      <label class="text-caption font-medium text-fg-default">
        Instructions <span class="font-regular text-fg-muted">(optional)</span>
      </label>
      <textarea
        v-model="instructions"
        autofocus
        placeholder="Test this for IDOR"
        class="min-h-24 w-full rounded border border-line-subtle bg-surface-page px-3 py-2 text-caption text-fg-strong placeholder-fg-muted focus:outline-none focus:ring-1 focus:ring-line-focus" />
    </section>

    <footer class="flex items-center justify-end gap-2">
      <Button
        label="Cancel"
        severity="contrast"
        text
        size="small"
        @click="onCancel" />
      <Button
        size="small"
        class="gap-2"
        @click="handleConfirm">
        <span class="font-bold">Launch</span>
        <kbd class="rounded bg-white/20 px-1.5 py-0.5 font-mono text-caption leading-none">
          {{ launchShortcut }}
        </kbd>
      </Button>
    </footer>
  </div>
</template>
