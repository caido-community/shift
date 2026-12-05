<script setup lang="ts">
import Button from "primevue/button";

import { TextShimmer } from "@/components/common/TextShimmer";
import { useFloatStore } from "@/stores/float";
import { useAnimatedDots } from "@/utils";

const floatStore = useFloatStore();
const generatingText = useAnimatedDots("Generating", true);
</script>

<template>
  <div class="w-full h-5 flex items-center justify-between">
    <TextShimmer class="text-caption font-mono">{{ generatingText }}</TextShimmer>

    <Button
      severity="tertiary"
      icon="fas fa-stop-circle"
      class="hover:text-fg-strong"
      :pt:root="{
        style: {
          width: 'fit-content',
          padding: '0 0.05rem',
        },
      }"
      @mousedown.stop
      @click="floatStore.stopQuery" />
  </div>
</template>
