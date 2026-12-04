<script setup lang="ts">
import type { ReasoningUIPart } from "ai";
import type { MessageState } from "shared";
import { nextTick, ref, watch } from "vue";

import { Markdown } from "../Markdown";

import { useReasoning } from "./useReasoning";

import { TextShimmer } from "@/components/common/TextShimmer";

const { text, partState, messageState, reasoningTime } = defineProps<{
  text: string;
  partState: ReasoningUIPart["state"];
  messageState: MessageState | undefined;
  reasoningTime: string | undefined;
}>();

const {
  showReasoning,
  toggleReasoning,
  isStreaming,
  hasContent,
  reasoningLabel,
  reasoningDuration,
} = useReasoning({
  text: () => text,
  partState: () => partState,
  messageState: () => messageState,
  reasoningTime: () => reasoningTime,
});

const streamingContainer = ref<HTMLDivElement>();

watch(
  () => text,
  async () => {
    if (!isStreaming.value || !hasContent.value) return;
    await nextTick();
    const container = streamingContainer.value;
    if (container === undefined) return;
    container.scrollTop = container.scrollHeight;
  }
);
</script>

<template>
  <div class="text-caption">
    <component
      :is="!isStreaming && hasContent ? 'button' : 'div'"
      :class="[
        'flex items-center gap-1.5 h-5 text-fg-subtle',
        !isStreaming && hasContent && 'group hover:!text-fg-strong transition-colors',
      ]"
      @click="!isStreaming && hasContent ? toggleReasoning() : undefined">
      <component
        :is="isStreaming ? TextShimmer : 'span'"
        class="select-none">
        {{ reasoningLabel
        }}<span
          v-if="!isStreaming && reasoningDuration"
          class="text-fg-muted group-hover:!text-fg-default transition-colors">
          for {{ reasoningDuration }}
        </span>
      </component>
      <i
        v-if="!isStreaming && hasContent"
        class="fas fa-chevron-right text-caption text-fg-muted transition-all duration-150 ease-in-out ml-1.5"
        :class="[showReasoning ? 'rotate-90 opacity-100' : 'opacity-0 group-hover:!opacity-100']" />
    </component>

    <div
      v-if="isStreaming && hasContent && text"
      ref="streamingContainer"
      class="max-h-48 overflow-y-auto shift-fade-top shift-scrollbar-hide scroll-smooth">
      <div class="text-fg-muted">
        <Markdown :text="text" />
      </div>
    </div>

    <div
      v-if="!isStreaming && showReasoning && hasContent && text"
      class="max-h-48 overflow-y-auto shift-scrollbar-hide py-0.5">
      <div class="text-fg-muted">
        <Markdown :text="text" />
      </div>
    </div>
  </div>
</template>
