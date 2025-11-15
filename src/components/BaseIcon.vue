<script setup lang="ts">
import {computed, defineProps} from 'vue'

const props = defineProps<{
  name: string | undefined,
  clickable?: boolean,
  bg?: string,
  size?: string
  colorFull?: boolean,
  isDark?: boolean
}>()

const size = computed(() => {
  return props.size ? `${props.size}px`: '16px'
})

const iconUrl = computed(() => {
  return props.name
    ? new URL(`../assets/icons/${props.name}.svg`, import.meta.url).href
    : ''
})
</script>

<template>
  <img
    v-if="name"
    class="erg-sales-icon"
    :src="iconUrl"
    :class="{'erg-sales-icon_clickable': clickable, 'erg-sales-icon_dark': isDark, 'erg-sales-icon_colorful': colorFull}"
    alt="icon"
  >
</template>

<style lang="scss" scoped>
.erg-sales-icon {
  width: v-bind(size);
  min-width: 16px;
  height: v-bind(size);
  display: block;
  filter: invert(0);


  &_clickable {
    cursor: pointer;
  }

  &_dark {
    filter: invert(1) grayscale(100%);
  }

  &_colorful {
    filter: invert(0);
  }

}
</style>
