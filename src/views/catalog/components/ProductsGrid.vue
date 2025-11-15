<script setup lang="ts">
import MainCard from '@/components/card/MainCard.vue'
import type { Product } from '@/types'

const cards: Product[] = [
  {
    id: 1,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  },
  {
    id: 2,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  },
  {
    id: 3,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  },
  {
    id: 4,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  },
  {
    id: 5,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  },
  {
    id: 6,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  },
  {
    id: 7,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  },
  {
    id: 8,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  },
  {
    id: 9,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  },
  {
    id: 10,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  },
  {
    id: 11,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  },
  {
    id: 12,
    name: "Double Bed & Side Tables",
    originalPrice: 230,
    discountedPrice: 200,
  }

]
</script>

<template>
  <div class="CatalogPage__content">
      <div class="CatalogPage__grid">
        <MainCard
          v-for="card in cards"
          :key="card.id"
          :card="card"
        />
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
