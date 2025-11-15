<script setup lang="ts">
import type {Furniture} from '@/types'

const categories: Furniture[] = [
  {
    id: 1,
    name: "Bedroom Furniture"
  },
  {
    id: 2,
    name: "Living Room Furniture"
  },
  {
    id: 3,
    name: "Sofa Sets"
  },
  {
    id: 4,
    name: "Dinning Room Furniture"
  }
];
</script>

<template>
  <section class="RangeOfCategoriesSection">
    <div class="container">
      <div class="RangeOfCategoriesSection__header">
        <h1 class="RangeOfCategoriesSection__title">View Our Range Of Categories</h1>
        <p class="RangeOfCategoriesSection__description">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit,
          sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam.
        </p>
      </div>
      <div class="RangeOfCategoriesSection__body">
        <div
          v-for="category in categories"
          :key="category.id"
        class="RangeOfCategoriesSection__category"
        >
          <div class="RangeOfCategoriesSection__category-img">
            <h3 class="RangeOfCategoriesSection__category-title">
              {{ category.name }}
            </h3>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.RangeOfCategoriesSection {
  display: flex;
  flex-direction: column;
  background-color: white;
  width: 100%;
  padding: 6.2rem 0;
  text-align: center;

  &__header {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2rem;
    margin-bottom: 3rem;
  }

  &__title {
    max-width: 518px;
    color: #3D3D3D;
    font-weight: 500;
    font-size: 2.25rem;
    line-height: 1.2;
  }

  &__description {
    max-width: 609px;
    font-weight: 300;
    font-size: 1rem;
    line-height: 1.6;
    color: #666666;
  }

  /* --- Основная сетка --- */
  &__body {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    max-width: 1231px;
    margin: 0 auto;
  }

  /* --- Каждая категория --- */
  &__category {
    position: relative;
    background: #A6A6A6; /* временный цвет-заглушка */
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    cursor: pointer;
    aspect-ratio: 4 / 5; /* чтобы карточки сохраняли пропорции */

    &:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
    }

    /* Картинка */
    &-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    /* Название поверх картинки */
    &-title {
      position: absolute;
      bottom: 1.6rem;
      left: 1.18rem;
      margin: 0;
      font-size: 1.36rem;
      font-weight: 200;
      color: white;
      text-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
      text-align: left;
    }
  }

  /* --- Разное расположение карточек --- */
  &__category:nth-child(1) {
    grid-row: span 2; /* первая — высокая */
    width: 392px;
    height: 513px;
  }

  &__category:nth-child(2),
  &__category:nth-child(4) {
    aspect-ratio: 1.63 / 1; /* средние — ниже */

  }

  &__category:nth-child(3) {
    grid-row: span 2; /* последняя — высокая */
    width: 392px;
    height: 513px;
  }
}
</style>
