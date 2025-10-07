<template>
  <div>
    <LoadingPage v-if="isPageLoading" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
<script setup>
const isPageLoading = useState('isPageLoading', () => true)

onMounted(() => {
  isPageLoading.value = false
})
</script>