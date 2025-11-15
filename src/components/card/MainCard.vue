<script setup lang="ts">
  import type { Product } from '@/types'

  const props = defineProps<{
    card: Product
  }>()

  const calcDiscount = (originalPrice: number, discountedPrice: number): number => {
    return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
  };

  const addToCart = (product: Product) => {
    console.log('Added to cart', product);
    // логика добавления в корзину (-_-)
    alert(`Товар "${product.name}" добавлен в корзину! `);
  };
</script>

<template>
<div class="MainCard">
  <div
    class="MainCard__card"
  >
    <div class="MainCard__img">
      <div
        v-if="card.originalPrice > card.discountedPrice"
        class="MainCard__discountBadge"
      >
        -{{ calcDiscount(card.originalPrice, card.discountedPrice) }}%
      </div>
    </div>
    <div class="MainCard__content">
      <div class="MainCard__title">{{card.name}}</div>
      <div class="MainCard__footer">
        <div class="MainCard__price">
        <span class="MainCard__price MainCard__price--old">
            ${{ card.originalPrice.toFixed(2) }}
        </span>
          <span class="MainCard__price MainCard__price--new">
            ${{ card.discountedPrice.toFixed(2) }}
        </span>
        </div>
        <button
        class="MainCard__addToCart"
        @click="addToCart(card)"
        aria-label="Add to cart"
        >
          <img src="/plus.svg" alt="Add to cart">
        </button>
      </div>
    </div>
  </div>
</div>
</template>

<style scoped lang="scss">
.MainCard{
  display: grid;
  gap: 1.8rem;
  margin-top: 2.4rem;
  position: relative;
  overflow: hidden;
  width: 286px;
  height: 432px;

    &:hover {
      transform: translateY(-6px);
    }


  &__img {
    max-width: 100%;
    width: 286px;
    aspect-ratio: 4/5;
    background-color: #A6A6A6;
    border-radius: 14px;
  }

  &__discountBadge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: #3D3D3D;
    color: white;
    border-radius: 10px;
    padding: 6px 12px;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1;
    opacity: 1;
    z-index: 2;
    transition: all 0.3s ease;

    &:hover {
      background: #fa4040;
      transform: scale(1.05);
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    padding: 0.75rem 0.8rem;
    gap: 0.5rem;
  }

  &__title {
    font-weight: 400;
    font-size: 1.4rem;
    line-height: 1.4;
    color: #404040;
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__price {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    line-height: 1.4;
    font-family: Oxygen;

    &--old {
      font-size: 0.875rem;
      text-decoration: line-through;
      color: #404040;
    }

    &--new {
      font-size: 1rem;
      color: #000000;
      font-weight: 600;
    }
  }

  &__addToCart {
    background: white;
    border: none;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: #A6A6A6;
      transform: scale(1.1);
    }
  }
}


</style>
