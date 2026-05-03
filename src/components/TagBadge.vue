<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <span class="inline-block rounded-md border border-accent/20 bg-accent-muted px-3 py-1 text-xs font-semibold text-accent-light">
    {{ label }}
  </span>
</template>
