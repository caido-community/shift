<script setup lang="ts">
import { onClickOutside } from "@vueuse/core";
import { computed, ref, useTemplateRef } from "vue";

import { useSession } from "../../useSession";
import { hint } from "../ModelSelector/tooltip";

import { type ContextSegment, formatTokens, getCacheHitRate } from "@/agent/utils/contextUsage";

const RING_RADIUS = 6;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const SEGMENT_CLASSES: Record<ContextSegment["kind"], string> = {
  system: "bg-category-amber-line",
  tools: "bg-category-fern-line",
  skills: "bg-category-violet-line",
  turn: "bg-fill-neutral",
  latest: "bg-category-azure-line",
};

const session = useSession();
const usage = computed(() => session.estimateContextUsage());
const cacheHitRate = computed(() => getCacheHitRate(session.chat.messages));
const percentage = computed(() => Math.min(100, Math.max(0, Math.round(usage.value.percentage))));
const freeTokens = computed(() =>
  Math.max(0, usage.value.availableTokens - usage.value.usedTokens)
);
const reservedTokens = computed(
  () => usage.value.contextWindowTokens - usage.value.availableTokens
);

const levelClass = computed(() => {
  if (percentage.value >= 90) return "text-fg-danger";
  if (percentage.value >= 70) return "text-fg-secondary";
  return "";
});

const hovered = ref(false);
const pinned = ref(false);
const open = computed(() => hovered.value || pinned.value);

const root = useTemplateRef("root");
onClickOutside(root, () => {
  pinned.value = false;
});
</script>

<template>
  <div
    ref="root"
    class="relative"
    @mouseleave="hovered = false">
    <button
      type="button"
      class="flex items-center gap-1.5 h-8 px-2 rounded text-caption tabular-nums cursor-pointer transition-colors"
      :class="open ? 'bg-surface-hover text-fg-default' : 'text-fg-muted hover:text-fg-default'"
      @mouseenter="hovered = true"
      @click="pinned = !pinned">
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        class="-rotate-90"
        :class="levelClass">
        <circle
          cx="8"
          cy="8"
          :r="RING_RADIUS"
          fill="none"
          stroke-width="2"
          class="stroke-line-default" />
        <circle
          cx="8"
          cy="8"
          :r="RING_RADIUS"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          :stroke-dasharray="`${(percentage / 100) * RING_CIRCUMFERENCE} ${RING_CIRCUMFERENCE}`" />
      </svg>
      {{ percentage }}%
    </button>

    <div
      v-if="open"
      class="absolute bottom-full right-0 pb-2 z-50">
      <!-- eslint-disable design/no-arbitrary-value -- the size clamps to the viewport, which is a measurement rather than a design value -->
      <div
        class="w-[min(24rem,calc(100vw-2rem))] bg-surface-page border border-line-subtle rounded px-4 py-3.5">
        <!-- eslint-enable design/no-arbitrary-value -->
        <div class="flex items-center justify-between text-caption leading-4">
          <span class="font-medium text-fg-default">Context window</span>
          <span class="text-fg-subtle tabular-nums">{{ percentage }}% full</span>
        </div>

        <div class="flex items-center gap-0.5 h-5 mt-2 overflow-hidden">
          <div
            v-for="(segment, index) in usage.segments"
            :key="index"
            v-tooltip.top="hint(segment.label, `${formatTokens(segment.tokens)} tokens`)"
            class="h-3 rounded-none transition-transform duration-100 hover:scale-y-150 hover:brightness-150"
            :class="[
              SEGMENT_CLASSES[segment.kind],
              segment.kind === 'turn' || segment.kind === 'latest' ? 'min-w-1.5' : 'min-w-3',
            ]"
            :style="{ flex: `${segment.tokens} 1 0` }" />
          <div
            v-if="freeTokens > 0"
            v-tooltip.top="hint('Free', `${formatTokens(freeTokens)} tokens`)"
            class="h-3 min-w-1 rounded-none bg-fill-neutral-subtle"
            :style="{ flex: `${freeTokens} 1 0` }" />
          <div
            v-tooltip.top="
              hint(
                'Reserved',
                `${formatTokens(reservedTokens)} tokens kept free. Shift compacts the conversation before using them`
              )
            "
            class="h-3 min-w-1 rounded-none border-l border-dashed border-line-strong bg-surface-raised"
            :style="{ flex: `${reservedTokens} 1 0` }" />
        </div>

        <div class="flex justify-between mt-2.5 text-caption text-fg-muted tabular-nums">
          <span>
            {{ formatTokens(usage.usedTokens) }} of {{ formatTokens(usage.availableTokens) }} tokens
          </span>
          <span v-if="cacheHitRate !== undefined">{{ Math.round(cacheHitRate) }}% cache hit</span>
        </div>
      </div>
    </div>
  </div>
</template>
