<script setup lang="ts">
import FiltersSidebar from './components/FiltersSidebar.vue'
import ProductsSearch from './components/ProductsSearch.vue'
import ProductsGrid from './components/ProductsGrid.vue'
import FooterNewsletter from '@/components/App/FooterNewsletter.vue'
</script>

<template>
  <div class="CatalogPage">
    <div class="container CatalogPage__container">
      <FiltersSidebar />
      <div class="CatalogPage__content">
        <h1>Our Collection Of Products</h1>
        <ProductsSearch />
        <div class="CatalogPage__titleCardSumDescription">
          <h3 class="CatalogPage__title">Showing 1–12 of 24 item(s)</h3>
          <p class="CatalogPage__description">Lorem ipsum dolor sit amet,
            consectetur adipisicing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <ProductsGrid />
        <div class="CatalogPage__loadMore">
          <p>Showing 1–12 of 24 item(s)</p>
          <button class="CatalogPage__loadMoreBtn">
              Load More >
          </button>
        </div>
      </div>
    </div>
    <footer-newsletter/>
  </div>
</template>

<style scoped lang="scss">
.CatalogPage {
  &__container {
    display: flex;
    gap: 40px;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding-top: 32px;
  }

  h1 {
    width: 100%;
    font-weight: 700;
    font-size: 36px;
    color: #3D3D3D;
  }

  &__title {
    color: #414141;
    font-size: 17px;
    font-weight: 700;
  }

  &__description {
    color: #949494;
    font-size: 16px;
    font-weight: 300;
  }

  &__loadMore {

  }

  &__loadMoreBtn {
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
}

</style>
