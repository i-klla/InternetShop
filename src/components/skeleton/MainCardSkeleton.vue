<script setup lang="ts">

</script>

<template>
  <div class="MainCardSkeleton">
    <a-skeleton-image class="MainCardSkeleton__img" style="width: 286px; height: 357px;"/>
    <a-skeleton active/>
  </div>
</template>

<style lang="scss">
.MainCardSkeleton {
  width: 286px;
  min-height: 438px;

  .ant-skeleton-image {
    width: 286px !important;
    height: 357px !important;
  }
}
</style>
