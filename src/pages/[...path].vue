<script setup lang="ts">
import { ICONS } from "@/lib/constants/icons";
</script>

<template>
  <div class="flex flex-col items-center justify-center h-screen gap-3">
    <p class="text-[17px]">Page not found</p>
    <UButton label="Go home" variant="link" color="neutral" to="/" :icon="ICONS.home" />
  </div>
</template>
