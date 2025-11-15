<script setup lang="ts">
</script>

<template>
  <section class="SellingProportionsSection">
    <div class="container SellingProportionsSection__container">
      <div class="SellingProportionsSection__header">
        <h1 class="SellingProportionsSection__title">Have a Look at Our Unique Selling Proportions</h1>
        <button class="SellingProportionsSection__button">Read More ></button>
      </div>
      <div class="SellingProportionsSection__body">
        <p class="SellingProportionsSection__description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Suspendisse varius enim in eros elementum tristique.
          Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
        </p>
        <div class="SellingProportionsSection__stats">
          <div class="stat-item">
            <div class="stat-value">99%</div>
            <div class="stat-description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros.
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-value">100%</div>
            <div class="stat-description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.SellingProportionsSection {
  display: flex;
  flex-direction: column;
  background-color: #666666;
  width: 100%;
  padding: 6.2rem 0;

  &__container {
    display: flex;
    gap: 9rem;

  }

  &__header {
    display: flex;
    flex-direction: column;
    gap: 1.8rem;

  }

  &__title {
    max-width: 456px;
    color: white;
    font-weight: 500;
    font-size: 2.25rem;
    line-height: 1.2;
    margin: 0;
  }

  &__button {
    width: 181px;
    height: 59px;
    padding: 1rem 2rem;
    border-radius: 64px;
    color: white;
    background-color: #282828;
    font-size: 1.25rem;
    line-height: 1.2;
    text-align: center;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      transform: translateX(6px);
    }
  }

  &__body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2rem;
  }

  &__description {
    width: 616px;
    font-weight: 300;
    font-size: 1rem;
    line-height: 1.6;
    color: white;

  }

  &__stats {
    display: flex;
    gap: 3rem;
    max-width: 500px;
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .stat-value {
    color: white;
    font-size: 3rem;
    font-weight: 500;
    line-height: 1;
  }

  .stat-description {
    color: white;
    font-size: 1rem;
    line-height: 1.8;
    font-weight: 300;
    max-width: 100%;
    width: 18.75rem;
  }
}
</style>
