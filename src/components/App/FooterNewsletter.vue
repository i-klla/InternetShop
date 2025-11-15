<script setup lang="ts">
const productsLinks = [
  "Lorem Ipsum",
  "Lorem Ipsum Text",
  "Lorem Ipsum",
  "Lorem Ipsum",
  "Lorem Ipsum Text",
  "Lorem Ipsum"
]

const legalPagesLinks = [
  "Lorem Ipsum Text",
  "Lorem Ipsum",
  "Lorem Ipsum",
  "Lorem Ipsum Text",
  "Lorem Ipsum",
  "Lorem Ipsum"
]

const productsLinks2 = [
  "Lorem Ipsum",
  "Lorem Ipsum",
  "Lorem Ipsum"
]
</script>

<template>
  <footer class="Footer">
    <div class="container Footer__container">
      <!-- Верхняя часть с newsletter -->
      <div class="Footer__newsletter">
        <div class="Footer__newsletter-content">
          <h2 class="Footer__newsletter-title">
            Subscribe To Your Newsletter To Stay
          </h2>
          <p class="Footer__newsletter-subtitle">
            Updated About Discounts
          </p>
          <div class="Footer__newsletter-form">
            <input
              type="email"
              placeholder="person@email.com"
              class="Footer__newsletter-input"
            >
            <button class="Footer__newsletter-button">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.5 6.66669L9.0755 11.0504C9.63533 11.4236 10.3647 11.4236 10.9245 11.0504L17.5 6.66669M4.16667 15.8334H15.8333C16.7538 15.8334 17.5 15.0872 17.5 14.1667V5.83335C17.5 4.91288 16.7538 4.16669 15.8333 4.16669H4.16667C3.24619 4.16669 2.5 4.91288 2.5 5.83335V14.1667C2.5 15.0872 3.24619 15.8334 4.16667 15.8334Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Нижняя часть с ссылками -->
      <div class="Footer__main">
        <div class="Footer__columns">
          <!-- Колонка PRODUCTS -->
          <div class="Footer__column">
            <h3 class="Footer__column-title">PRODUCTS</h3>
            <ul class="Footer__links">
              <li v-for="(link, index) in productsLinks" :key="index">
                <a href="#" class="Footer__link">{{ link }}</a>
              </li>
            </ul>
          </div>

          <!-- Колонка LEGAL PAGES -->
          <div class="Footer__column">
            <h3 class="Footer__column-title">LEGAL PAGES</h3>
            <ul class="Footer__links">
              <li v-for="(link, index) in legalPagesLinks" :key="index">
                <a href="#" class="Footer__link">{{ link }}</a>
              </li>
            </ul>
          </div>

          <!-- Колонка PRODUCTS -->
          <div class="Footer__column">
            <h3 class="Footer__column-title">PRODUCTS</h3>
            <ul class="Footer__links">
              <li v-for="(link, index) in productsLinks2" :key="index">
                <a href="#" class="Footer__link">{{ link }}</a>
              </li>
            </ul>
          </div>

          <!-- Колонка PRODUCTS -->
          <div class="Footer__column">
            <h3 class="Footer__column-title">PRODUCTS</h3>
            <ul class="Footer__links">
              <li v-for="(link, index) in productsLinks2" :key="index">
                <a href="#" class="Footer__link">{{ link }}</a>
              </li>
            </ul>
          </div>

          <!-- Колонка LEGAL PAGES -->
          <div class="Footer__column">
            <h3 class="Footer__column-title">LEGAL PAGES</h3>
            <ul class="Footer__links">
              <li v-for="(link, index) in legalPagesLinks.slice(0, 3)" :key="index">
                <a href="#" class="Footer__link">{{ link }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Копирайт -->
      <div class="Footer__copyright">
        <p>Copyright @ 2023 Review Bariatrics, Inc</p>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.Footer {
  background: #3D3D3D;
  width: 100%;
  padding: 4rem 0 2rem;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(22px);
    z-index: -1;
  }

  &__container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  &__newsletter {
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    padding-bottom: 3rem;
    margin-bottom: 3rem;
  }

  &__newsletter-content {
    text-align: center;
    max-width: 600px;
    margin: 0 auto;
  }

  &__newsletter-title {
    font-size: 2rem;
    font-weight: 500;
    color: white;
    line-height: 1.2;
    margin: 0 0 0.5rem;
  }

  &__newsletter-subtitle {
    font-size: 1.125rem;
    color: #cecccc;
    margin: 0 0 2rem;
    font-weight: 300;
  }

  &__newsletter-form {
    display: flex;
    max-width: 400px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 42px;
    overflow: hidden;
    backdrop-filter: blur(22px);
    height: 56px;
  }

  &__newsletter-input {
    flex: 1;
    padding: 0 20px;
    border: none;
    outline: none;
    font-size: 1rem;
    color: white;
    background: transparent;

    &::placeholder {
      color: rgba(255, 255, 255, 0.6);
    }
  }

  &__newsletter-button {
    width: 40px;
    height: 40px;
    margin: 8px;
    border-radius: 50%;
    border: none;
    background: #282828;
    color: white;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    &:hover {
      background: rgba(0, 0, 0, 0.32);
    }
  }

  &__main {
    margin-bottom: 2rem;
  }

  &__columns {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 2rem;
  }

  &__column-title {
    font-size: 1.125rem;
    font-weight: 500;
    color: white;
    margin: 0 0 1.5rem;
  }

  &__links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  &__link {
    color: #cecccc;
    text-decoration: none;
    font-size: 0.875rem;
    font-weight: 300;
    transition: color 0.3s ease;
    line-height: 1.4;

    &:hover {
      color: white;
    }
  }

  &__copyright {
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    padding-top: 2rem;
    text-align: center;

    p {
      margin: 0;
      color: #cecccc;
      font-size: 0.875rem;
      font-weight: 300;
    }
  }
}
</style>
