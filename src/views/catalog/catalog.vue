<script setup lang="ts">
import FiltersSidebar from './components/FiltersSidebar.vue'
import ProductsSearch from './components/ProductsSearch.vue'
import ProductsGrid from './components/ProductsGrid.vue'
import FooterNewsletter from '@/components/App/FooterNewsletter.vue'
import VButton from '@/components/V/VButton.vue'
import { onMounted } from 'vue'
import shopApi from '@/api/shopApi.ts'
import { ref } from 'vue'
import type { Product } from '@/types'

onMounted(async () => {
  await fetchProducts()
})

const products = ref<Product[]>()

async function fetchProducts() {
  try {
    const response = await shopApi.get("/products")
    products.value = response.data
    isLoading.value = false
  }
  catch (err) {
    console.error(err)
  }
}

const isLoading = ref(true)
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
        <ProductsGrid :products="products" :is-loading="isLoading" />
        <div class="CatalogPage__loadMore">
          <p>Showing 1–12 of 24 item(s)</p>
          <v-button>Load More ></v-button>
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
}

</style>
