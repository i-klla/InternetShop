<script setup lang="ts">

import MainSection from '@/views/main/components/MainSection.vue'
import FeaturedProducts from '@/views/main/components/FeaturedProducts.vue'
import RangeOfCategories from '@/views/main/components/RangeOfCategories.vue'
import MostPopularProducts from '@/views/main/components/MostPopularProducts.vue'
import SellingProportions from '@/views/main/components/SellingProportions.vue'
import LatestOngoings from '@/views/main/components/LatestOngoings.vue'
import FAQ from '@/views/main/components/FAQ.vue'
import FooterNewsletter from '@/components/App/FooterNewsletter.vue'
</script>

<template>
  <div class="mainView">
    <main-section/>
    <featured-products/>
    <range-of-categories/>
    <most-popular-products/>
    <selling-proportions/>
    <latest-ongoings/>
    <f-a-q/>
    <footer-newsletter/>
  </div>
</template>

<style scoped lang="scss">
 .mainView {
   display: flex;
   flex-direction: column;
   justify-content: center;
 }
</style>
