<script setup lang="ts">
import BaseIcon from '@/components/BaseIcon.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isHomePage = computed(() => {
  return route.path === '/'
})
</script>

<template>
  <header class="header" :class="{'header_dark': isHomePage}">
    <div class="container">
      <div>
        <base-icon name="logo" size="40" :is-dark="isHomePage" />
      </div>
      <div class="header__menu">
        <router-link class="header__link" to="/"> Home</router-link>
        <router-link class="header__link" to="/catalog">Catalog</router-link>
        <router-link class="header__link" to="/">Contact Us</router-link>
        <router-link class="header__link" to="/">Blog</router-link>
      </div>
      <div class="header__icons">
        <base-icon name="profil" size="20" :is-dark="isHomePage" />
        <base-icon name="basket" size="20" :is-dark="isHomePage"/>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
.header {
  display: flex;
  padding-top: 40px;
  background-color: white;

  &_dark{
    background-color: #00000099;
    .header__link{ color: white }
  }

  .container {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__menu {
    display: flex;
    gap: 40px;

    a {
      color: black;
    }
  }

  &__icons {
    display: flex;
    gap: 30px;
  }

}
</style>
