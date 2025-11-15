<script setup lang="ts">
import MainCard from '@/components/card/MainCard.vue';
import type { Product } from '@/types';

const cards: Product[] = [
  {
    id: 1,
    name: "Double Bed & Side Tables",
    originalPrice: 230.00,
    discountedPrice: 200.00
  },
  {
    id: 2,
    name: "Double Bed & Side Tables",
    originalPrice: 230.00,
    discountedPrice: 200.00
  },
  {
    id: 3,
    name: "Double Bed & Side Tables",
    originalPrice: 230.00,
    discountedPrice: 200.00
  },
  {
    id: 4,
    name: "Double Bed & Side Tables",
    originalPrice: 230.00,
    discountedPrice: 200.00
  }
];
</script>

<template>
<section class="FeaturedProductsSection">
  <div class="container">
    <div class="FeaturedProductsSection__header">
      <h1 class="FeaturedProductsSection__title">Featured Products</h1>
      <p class="FeaturedProductsSection__description">Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Nulla fringilla nunc in molestie feugiat.
        Nunc auctor consectetur elit, quis pulvina.
      </p>
    </div>
    <div class="FeaturedProductsSection__body">
      <MainCard
        v-for="card in cards"
        :key="card.id"
        :card="card"
      />
    </div>
  </div>
</section>
</template>

<style scoped lang="scss">
.FeaturedProductsSection {
  display: flex;
  flex-direction: column;
  background-color: white;
  width: 100%;
  padding: 6.2rem 0;

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__title {
    max-width: 309px;
    color: #3D3D3D;
    font-weight: 500;
    font-size: 2.25rem;
    line-height: 1.2;
  }

  &__description {
    max-width: 507px;
    font-weight: 300;
    font-size: 1rem;
    line-height: 1.6;
    color: #666666;
  }

  &__body {
    display: flex;
    justify-content: space-between;
  }

}
</style>
