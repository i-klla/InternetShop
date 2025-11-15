<script setup lang="ts">
import AppHeader from '@/components/App/AppHeader.vue'
import MainSection from '@/views/main/components/MainSection.vue'
</script>

<template>
  <div class="layout">
      <app-header />
      <router-view/>
  </div>
</template>

<style scoped>
.layout {
  background: white;
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow: auto;
}
</style>
