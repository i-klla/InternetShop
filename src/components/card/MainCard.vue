<script setup lang="ts">
  import type { Product } from '@/types'

  const props = defineProps<{
    card: Product
  }>()

  // const calcDiscount = (originalPrice: number, discountedPrice: number): number => {
  //   return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
  // };

  const addToCart = (product: Product) => {
    console.log('Added to cart', product);
    // логика добавления в корзину (-_-)
    alert(`Товар "${product.title}" добавлен в корзину! `);
  };
</script>

<template>
<div class="MainCard">
  <div
    class="MainCard__card"
  >
    <div class="MainCard__img-wrapper">
      <img class="MainCard__img" :src="card.images[0]" alt="">
    </div>
    <div class="MainCard__content">
      <div class="MainCard__title">{{card.title}}</div>
      <div class="MainCard__footer">
        <div class="MainCard__price">
            ${{ card.price }}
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
  max-width: 286px;

    &:hover {
      transform: translateY(-6px);
    }


  &__img-wrapper {
    max-width: 100%;
    max-height: 357px;
    aspect-ratio: 4/5;
    background-color: #A6A6A6;
    border-radius: 14px;

  }

  &__img {
    height: 100%;
    width: 100%;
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
    flex-grow: 1;
  }

  &__title {
    font-weight: 400;
    font-size: 18px;
    line-height: 1.4;
    color: #404040;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: auto;
  }

  &__price {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    line-height: 1.4;
    font-family: Oxygen;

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
