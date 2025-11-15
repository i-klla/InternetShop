<script setup lang="ts">

</script>

<template>
  <section class="mainSection">
    <h1 class="mainSection__title">
      Crafting Comfort, Redefining Spaces. Your Home, Your Signature Style!
    </h1>

    <p class="mainSection__subtitle">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      fringilla nunc in molestie feugiat. Nunc auctor consectetur elit, quis pulvina.
      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      Nulla fringilla nunc in molestie feugiat
    </p>

    <div class="mainSection__search">
      <input
        class="mainSection__input"
        type="text"
        placeholder="Search An Item"
      />
      <button class="mainSection__btn">
        <img src="/searchIcons.svg" alt="searchIcons">
      </button>
    </div>
  </section>
</template>

<style scoped lang="scss">
.mainSection {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  padding: 8rem 1rem;
  text-align: center;
  background-color: #00000099;
  width: 100%;
  min-height: 100vh;

  &__title {
    max-width: 800px;
    color: white;
    font-weight: 500;
    font-size: 2.8rem;
    line-height: 1.2;
  }

  &__subtitle {
    max-width: 650px;
    color: #cecccc;
    font-weight: 300;
    font-size: 1rem;
    line-height: 1.4;
  }

  &__search {
    position: relative;
    width: 100%;
    max-width: 350px;
    height: 56px;
  }

  &__input {
    width: 100%;
    height: 100%;
    border-radius: 42px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    background: rgba(255, 255, 255, 0.05);
    color: white;
    font-size: 1rem;
    padding: 0 50px 0 20px;
    outline: none;
    backdrop-filter: blur(22px);

    &::placeholder {
      color: rgba(255, 255, 255, 0.6);
    }
  }

  &__btn {
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: none;
    background: #282828;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: rgba(0, 0, 0, 0.32);
    }

    img {
      width: 18px;
      height: 18px;
    }
  }
}

@media (max-width: 1024px) {
  .mainSection {
    gap: 1.5rem;
    margin: 6rem 1rem;

    &__title {
      font-size: 2.2rem;
    }

    &__subtitle {
      font-size: 0.95rem;
      max-width: 90%;
    }

    &__search {
      max-width: 320px;
    }
  }
}

@media (max-width: 768px) {
  .mainSection {
    margin: 5rem 1rem;

    &__title {
      font-size: 1.8rem;
    }

    &__subtitle {
      font-size: 0.9rem;
    }

    &__search {
      max-width: 280px;
    }
  }
}
</style>
