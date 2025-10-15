<template>
  <div class="bg-background min-h-screen flex flex-col items-center justify-center text-center p-6 gap-4">
    <h1 class="text-6xl font-bold text-red-500 drop-shadow-2xl">{{ error.statusCode }}</h1>
    <p class="text-lg text-white">{{ error.message }}</p>
    <p class="text-sm text-white">{{ error.statusMessage }}</p>
    <NuxtLink
      to="/"
      class="text-center w-fit px-6 py-2 rounded bg-primary text-white hover:bg-primary/30"
    >
      Go Home
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
defineProps<{ error: { statusCode: number; message: string; statusMessage: string } }>()

// optional: resetError clears error and goes back
// const handleError = () => clearError({ redirect: '/' })
</script>
