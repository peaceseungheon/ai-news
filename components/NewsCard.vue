<template>
  <div class="news-card" @click="navigateToDetail">
    <div class="image-container" v-if="article.imageUrl">
      <img :src="article.imageUrl" :alt="article.title" loading="lazy" />
    </div>
    <div class="content">
      <div class="meta">
        <span class="category">{{ article.category }}</span>
        <span class="date">{{ formattedDate }}</span>
      </div>
      <h3 class="title">{{ article.title }}</h3>
      <p class="summary">{{ article.summary }}</p>
      <div class="footer">
        <span class="source">{{ article.source }}</span>
        <span class="sentiment" :class="sentimentClass">{{ article.sentiment }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps(['article']);

const router = useRouter();

const formattedDate = computed(() => {
  return new Date(props.article.publishedAt).toLocaleDateString();
});

const sentimentClass = computed(() => {
  return props.article.sentiment.toLowerCase();
});

const navigateToDetail = () => {
  // Pass the original link as a query param to the read page
  router.push({ path: '/news/read', query: { url: props.article.link } });
};
</script>

<style scoped>
.news-card {
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.news-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
}

.image-container {
  height: 200px;
  overflow: hidden;
}

.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 0.5rem;
}

.category {
  font-weight: 600;
  color: #2563eb;
}

.title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
  line-height: 1.4;
  color: #1f2937;
}

.summary {
  font-size: 0.95rem;
  color: #4b5563;
  margin-bottom: 1.5rem;
  line-height: 1.6;
  flex-grow: 1;
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;
  border-top: 1px solid #f3f4f6;
  padding-top: 1rem;
}

.source {
  font-weight: 500;
  color: #374151;
}

.sentiment {
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 0.75rem;
}

.sentiment.positive {
  background-color: #d1fae5;
  color: #065f46;
}

.sentiment.neutral {
  background-color: #f3f4f6;
  color: #374151;
}

.sentiment.negative {
  background-color: #fee2e2;
  color: #991b1b;
}
</style>
