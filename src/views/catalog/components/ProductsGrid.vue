<script setup lang="ts">
import MainCard from '@/components/card/MainCard.vue'
import type { Product } from '@/types'
import MainCardSkeleton from '@/components/skeleton/MainCardSkeleton.vue'

defineProps<{
  products: Product[],
  isLoading: boolean
}>()


</script>

<template>
  <div class="CatalogPage__content">
      <div class="CatalogPage__grid">
        <template
        v-if="isLoading"
        >
          <main-card-skeleton
            v-for="card in 4"
            :key="card"
          />
        </template>
        <template
        v-else
        >
          <MainCard
            v-for="card in products"
            :key="card.id"
            :card="card"
          />
        </template>
      </div>
  </div>
</template>

<style scoped lang="scss">
.ProductsGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}
.CatalogPage {
  padding-top: 32px;

  &__aside {
    max-width: 286px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 24px;
    margin-top: -4.4rem;
  }
}
</style>
