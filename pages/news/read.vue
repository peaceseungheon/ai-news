<template>
  <div class="read-page">
    <div v-if="pending" class="loading">
      <div class="spinner"></div>
      <p>Loading article content...</p>
    </div>

    <div v-else-if="error" class="error-state">
      <h2>Failed to load article</h2>
      <p>{{ error.message }}</p>
      <button @click="goBack" class="back-btn">Go Back</button>
      <a :href="articleUrl" target="_blank" class="external-link">Read Original Article</a>
    </div>

    <article v-else class="article-container">
      <header class="article-header">
        <button @click="goBack" class="back-nav">← Back</button>
        <span class="source" v-if="data.source">{{ data.source }}</span>
        <h1 class="title">{{ data.title }}</h1>
        <div class="meta-info">
          <a :href="articleUrl" target="_blank" class="original-link">View Original Source ↗</a>
        </div>
      </header>

      <div class="article-content" v-html="data.content"></div>
      
      <!-- Fallback if content is empty -->
      <div v-if="!data.content" class="empty-content">
        <p>Could not extract content automatically.</p>
        <a :href="articleUrl" target="_blank" class="read-more-btn">Read full article on source site</a>
      </div>
    </article>
  </div>
</template>

<script setup>
const route = useRoute();
const router = useRouter();
const articleUrl = computed(() => route.query.url);

const { data, pending, error } = await useFetch('/api/scrape', {
  query: { url: articleUrl.value },
  lazy: true,
  server: false // easier to debug on client navigation first, but can be true
});

const goBack = () => {
  router.back();
};

// If no URL provided
if (!articleUrl.value) {
    router.push('/');
}
</script>

<style scoped>
.read-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
  background-color: #fff;
  min-height: 80vh;
}

.loading, .error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem;
  text-align: center;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.article-header {
  margin-bottom: 2rem;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 1.5rem;
}

.back-nav {
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  padding: 0;
}

.back-nav:hover {
  color: #111;
  text-decoration: underline;
}

.title {
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.3;
  margin-bottom: 1rem;
  color: #111;
}

.meta-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #666;
  font-size: 0.9rem;
}

.original-link {
  color: #2563eb;
  text-decoration: none;
}

.original-link:hover {
  text-decoration: underline;
}

.article-content {
  line-height: 1.8;
  font-size: 1.1rem;
  color: #374151;
}

/* Styles for scraped content (target common tags) */
:deep(.article-content p) {
  margin-bottom: 1.5rem;
}

:deep(.article-content img) {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  margin: 1rem 0;
}

:deep(.article-content h2), :deep(.article-content h3) {
  margin-top: 2rem;
  margin-bottom: 1rem;
  color: #111;
}

.read-more-btn {
  display: inline-block;
  background-color: #2563eb;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  margin-top: 1rem;
}

.read-more-btn:hover {
  background-color: #1d4ed8;
}
</style>
