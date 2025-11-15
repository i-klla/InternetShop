<script setup lang="ts">
import FilterBlock from './FilterBlock.vue'
import FilterItem from './FilterItem.vue'
</script>

<template>
  <div class="FiltersSidebar">
    <FilterBlock title="Categories">
      <FilterItem
        v-for="i in 5"
        :key="i"
        label="Lorem ipsum (3)"
        class="FiltersSidebar__list"
      />
    </FilterBlock>

    <FilterBlock title="Price Range">
      <div class="FiltersSidebar__price-list">
        <label
          v-for="i in 4"
          :key="i"
          class="FiltersSidebar__price-item"
        >
          <input type="checkbox" />
          <span>$20.00 – $50.00</span>
        </label>
      </div>
    </FilterBlock>
  </div>
</template>

<style scoped lang="scss">
.FiltersSidebar {
  width: 286px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 32px;

  &__list{
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding-top: 24px;
  }

  &__price-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
    padding-top: 23px;
  }

  &__price-item {
    display: flex;
    align-items: center;
    gap: 20px;
  }
}

</style>
