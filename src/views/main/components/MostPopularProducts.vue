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
  },

];
</script>

<template>
  <section class="MostPopularProductsSection">
    <div class="container">
      <div class="MostPopularProductsSection__header">
        <div class="MostPopularProductsSection__titleBlock">
          <h1 class="MostPopularProductsSection__title">Most Popular Products</h1>
          <p class="MostPopularProductsSection__description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Nulla fringilla nunc in molestie feugiat.
            Nunc auctor consectetur elit, quis pulvina.
          </p>
        </div>
        <button class="MostPopularProductsSection__button">View All ></button>
      </div>
      <div class="MostPopularProductsSection__body">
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
.MostPopularProductsSection {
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

  &__titleBlock {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;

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

  &__button {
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

  &__body {
    display: flex;
    justify-content: space-between;
  }

}
</style>
