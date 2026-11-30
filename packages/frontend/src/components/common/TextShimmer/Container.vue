<script setup lang="ts">
import { computed, useSlots, type VNode } from "vue";

const { duration = 0.7, spread = 2 } = defineProps<{
  duration?: number;
  spread?: number;
}>();

const slots = useSlots();

const extractText = (nodes: VNode[]): string => {
  let text = "";
  for (const node of nodes) {
    if (typeof node.children === "string") {
      text += node.children;
    } else if (Array.isArray(node.children)) {
      text += extractText(node.children as VNode[]);
    }
  }
  return text;
};

const slotText = computed(() => {
  const defaultSlot = slots.default?.();
  if (!defaultSlot || defaultSlot.length === 0) return "";
  return extractText(defaultSlot);
});

const dynamicSpread = computed(() => {
  return slotText.value.length * spread;
});

const shimmerStyle = computed(() => ({
  "--spread": `${dynamicSpread.value}px`,
  "--duration": `${duration}s`,
  backgroundImage: `linear-gradient(90deg, transparent calc(50% - var(--spread)), var(--color-fg-strong), transparent calc(50% + var(--spread))), linear-gradient(var(--color-fg-muted), var(--color-fg-muted))`,
  backgroundSize: "250% 100%, auto",
  backgroundRepeat: "no-repeat, padding-box",
}));
</script>

<template>
  <span
    class="relative inline-block bg-clip-text text-transparent animate-shimmer"
    :style="shimmerStyle">
    <slot />
  </span>
</template>
