<script setup lang="ts">
defineProps<{
  title: string,
}>()

</script>

<template>
  <div class="filter-block">
    <h3 class="filter-block__title">{{ title }}</h3>
    <slot />
  </div>
</template>

<style scoped lang="scss">
.filter-block {
  border: 1px solid #e2e2e2;
  padding: 30px;

  &__title {
    font-size: 22px;
    color: black;
  }
}
</style>

