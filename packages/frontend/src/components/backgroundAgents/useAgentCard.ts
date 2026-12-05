import { computed, type MaybeRefOrGetter, ref, toValue } from "vue";

import {
  type BackgroundAgent,
  type BackgroundAgentLog,
  type BackgroundAgentStatus,
  useBackgroundAgentsStore,
} from "@/stores/backgroundAgents";

const STATUS_ICON_CLASS: Record<BackgroundAgentStatus, string> = {
  queued: "fas fa-clock text-fg-muted",
  running: "fas fa-circle-notch fa-spin text-fg-secondary",
  done: "fas fa-check-circle text-fg-success",
  error: "fas fa-times-circle text-error-500",
  aborted: "fas fa-ban text-fg-muted",
};

const LOG_TEXT_CLASS: Record<BackgroundAgentLog["level"], string> = {
  info: "text-fg-subtle",
  success: "text-fg-subtle",
  error: "text-error-300",
};

export function useAgentCard(agentSource: MaybeRefOrGetter<BackgroundAgent>) {
  const store = useBackgroundAgentsStore();
  const agent = computed(() => toValue(agentSource));

  const statusIconClass = computed(() => STATUS_ICON_CLASS[agent.value.status]);
  const isRunning = computed(() => agent.value.status === "running");
  const canCancel = computed(
    () => agent.value.status === "queued" || agent.value.status === "running"
  );

  const expanded = ref(false);
  const toggleExpanded = () => {
    expanded.value = !expanded.value;
  };

  const cancelAgent = () => {
    store.cancelAgent(agent.value.id);
  };

  const removeAgent = () => {
    store.removeAgent(agent.value.id);
  };

  const logTextClass = (log: BackgroundAgentLog) => LOG_TEXT_CLASS[log.level];

  return {
    canCancel,
    isRunning,
    statusIconClass,
    expanded,
    toggleExpanded,
    cancelAgent,
    removeAgent,
    logTextClass,
  };
}
