<script setup lang="ts">

</script>

<template>

  <div class="ProductsSearch">
      <input
        class="ProductsSearch__input"
        type="text"
        placeholder="Search An Item"
      />
      <button class="ProductsSearch__btn">
        <img src="/searchIcons.svg" alt="searchIcons">
      </button>
  </div>
</template>

<style scoped lang="scss">
.ProductsSearch {
  position: relative;
  width: 100%;
  max-width: 922px;
  height: 56px;

  input {
    width: 100%;
    height: 100%;
    border-radius: 42px;
    border: 1px solid #00000026;
    background: rgba(255, 255, 255, 0.05);
    color: #000;
    font-size: 1rem;
    padding: 0 50px 0 20px;
    outline: none;
    backdrop-filter: blur(22px);

    &::placeholder {
      color: #5F5F5F
    }
  }
  button {
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: none;
    background: #666666;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: #373636;
    }

    img {
      width: 18px;
      height: 18px;
    }
  }
}
</style>
