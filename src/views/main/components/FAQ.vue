<script setup lang="ts">
import { ref } from 'vue'
import type { FAQItem } from '@/types'

const faqItems = ref<FAQItem[]>([
  {
    id: 1,
    question: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed?",
    answer: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet ex officie magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exercitation ullamcorper suscipit lobortis nisl ut aliquip ex ea",
    isOpen: true
  },
  {
    id: 2,
    question: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed?",
    answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.",
    isOpen: false
  },
  {
    id: 3,
    question: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed?",
    answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.",
    isOpen: false
  },
  {
    id: 4,
    question: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed?",
    answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.",
    isOpen: false
  }
])

const toggleFAQ = (id: number) => {
  faqItems.value = faqItems.value.map(item =>
    item.id === id
      ? { ...item, isOpen: !item.isOpen }
      : item
  )
}
</script>

<template>
  <section class="FAQSection">
    <div class="container FAQSection__container">
      <div class="FAQSection__header">
        <h1 class="FAQSection__title">Frequently Asked Questions</h1>
        <p class="FAQSection__description">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit,
          sed diam nonummy nibh euismod tincidunt ut laoreet.
        </p>
        <button class="FAQSection__button">Ask A Question ></button>
      </div>

      <div class="FAQSection__body">
        <div class="FAQSection__faq-list">
          <div
            v-for="item in faqItems"
            :key="item.id"
            class="FAQSection__faq-item"
            :class="{ 'is-open': item.isOpen }"
          >
            <div
              class="FAQSection__faq-question"
              @click="toggleFAQ(item.id)"
            >
              <span class="FAQSection__faq-text">{{ item.question }}</span>
              <span class="FAQSection__faq-icon">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    v-if="!item.isOpen"
                    d="M7 3L7 13M13 7L3 7"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                  <path
                    v-else
                    d="M3 7L13 7"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              </span>
            </div>

            <div
              class="FAQSection__faq-answer"
              v-show="item.isOpen"
            >
              <p>{{ item.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.FAQSection {
  display: flex;
  flex-direction: column;
  background-color: white;
  width: 100%;
  padding: 6.2rem 0;

  &__container {
    display: flex;
    gap: 4rem;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  &__header {
    display: flex;
    flex-direction: column;
    gap: 1.3rem;
    flex: 0 0 400px;
  }

  &__title {
    color: #3D3D3D;
    font-weight: 500;
    font-size: 2.25rem;
    line-height: 1.2;
    margin: 0;
  }

  &__description {
    font-weight: 300;
    font-size: 1rem;
    line-height: 1.6;
    color: #666666;
    margin: 0;
  }

  &__button {
    width: 224px;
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
    margin-top: 0.5rem;

    &:hover {
      transform: translateX(6px);
    }
  }

  &__body {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  &__faq-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  &__faq-item {
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    overflow: hidden;
    transition: all 0.3s ease;

    &.is-open {
      border-color: #282828;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }
  }

  &__faq-question {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    background: #f8f8f8;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:hover {
      background: #f0f0f0;
    }
  }

  &__faq-text {
    font-size: 1.125rem;
    font-weight: 500;
    color: #3D3D3D;
    line-height: 1.4;
    flex: 1;
    padding-right: 1rem;
  }

  &__faq-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: white;
    border: 1px solid #e0e0e0;
    color: #282828;
    transition: all 0.3s ease;
    flex-shrink: 0;

    .is-open & {
      background: #282828;
      color: white;
      border-color: #282828;
      transform: rotate(180deg);
    }
  }

  &__faq-answer {
    padding: 1.5rem;
    background: white;

    p {
      margin: 0;
      font-size: 1rem;
      line-height: 1.6;
      color: #666666;
    }
  }
}
</style>
