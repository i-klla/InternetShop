<script setup lang="ts">

</script>

<template>
  <button class="Button">
    <slot></slot>
  </button>
</template>

<style scoped lang="scss">
.Button {
  padding: 1rem 2rem;
  border-radius: 64px;
  color: white;
  background-color: #282828;
  font-size: 1.25rem;
  line-height: 1.2;
  text-align: center;
  transition: all 0.2s ease;

  &:hover {
    transform: translateX(6px);
  }
}
</style>
