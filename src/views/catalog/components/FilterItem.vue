<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ label: string }>()

const isOpen = ref(false)
function toggle() {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <li class="filter-item">
    <div class="filter-item__header" @click="toggle">
      <span>{{ label }}</span>
      <span class="filter-item__arrow" :class="{ open: isOpen }"><img src="/vector.svg" alt="vector"></span>
    </div>
    <div v-show="isOpen" class="filter-item__content">
      Дополнительная информация
    </div>
  </li>
</template>

<style scoped lang="scss">
.filter-item {
  list-style: none;
  margin-bottom: 10px;

  &__header {
    display: flex;
    justify-content: space-between;
    cursor: pointer;
    user-select: none;
  }

  &__arrow {
    transition: transform 0.3s ease;
  }

  &__arrow.open {
    transform: rotate(180deg);
  }

  &__content {
    margin-top: 5px;
    padding-left: 15px;
    font-size: 14px;
    color: #555;
  }
}
</style>
