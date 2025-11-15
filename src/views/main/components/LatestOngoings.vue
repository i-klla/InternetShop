<script setup lang="ts">
import type { BlogPost } from "@/types";

const blogposts: BlogPost[] = [
  {
    id: 1,
    title: "Lorem ipsum is a Dummy Text Used As The Heading Of a Blog",
    author: "Otiver Bennett",
    date: "18 Jan 2022"
  },
  {
    id: 2,
    title: "Lorem ipsum is a Dummy Text Used As The Heading Of a Blog",
    author: "Otiver Bennett",
    date: "18 Jan 2022"
  },
  {
    id: 3,
    title: "Lorem ipsum is a Dummy Text Used As The Heading Of a Blog",
    author: "Otiver Bennett",
    date: "18 Jan 2022"
  }

]

</script>

<template>
  <section class="LatestOngoingsSection">
    <div class="container">
      <div class="LatestOngoingsSection__header">
        <div class="LatestOngoingsSection__titleBlock">
          <h1 class="LatestOngoingsSection__title">Latest Ongoings</h1>
          <p class="LatestOngoingsSection__description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla fringilla nunc in
            molestie feugiat. Nunc auctor consectetur elit, quis pulvina.
          </p>
        </div>
        <button class="LatestOngoingsSection__button">Read All Blogs ></button>
      </div>
      <div class="LatestOngoingsSection__body">
        <div
          v-for="post in blogposts"
          :key="post.id"
          class="LatestOngoingsSection__post"
        >
          <div class="LatestOngoingsSection__card-image">
            <!-- Здесь будет изображение блога -->
          </div>
          <div class="LatestOngoingsSection__card-content">
            <div class="LatestOngoingsSection__card-meta">
              <span class="LatestOngoingsSection__card-author">{{ post.author }}</span>
              <span class="LatestOngoingsSection__card-date">• {{ post.date }}</span>
            </div>
            <h3 class="LatestOngoingsSection__card-title">
              {{ post.title }}
            </h3>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.LatestOngoingsSection {
  display: flex;
  flex-direction: column;
  background-color: white;
  width: 100%;
  padding: 6.2rem 0;

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 4rem;
  }

  &__titleBlock {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    max-width: 500px;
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
    white-space: nowrap;

    &:hover {
      transform: translateX(6px);
    }
  }

  &__body {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }

  &__card {
    background: #f8f8f8;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
    }
  }

  &__card-image {
    max-width: 100%;
    width: 396px;
    height: 275px;
    background-color: #A6A6A6; /* временный цвет для изображения */
    background-size: 20px 20px;
    border-radius: 20px;

  }

  &__card-content {
    padding: 1.5rem;
  }

  &__card-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
    font-size: 0.875rem;
    color: #666666;
  }

  &__card-author {
    font-weight: 500;
  }

  &__card-date {
    color: #888;
  }

  &__card-title {
    font-size: 1.25rem;
    font-weight: 400;
    line-height: 1.4;
    color: #3D3D3D;
    margin: 0;
  }
}
</style>
