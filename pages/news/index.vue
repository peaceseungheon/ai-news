<template>
  <div class="news-page">
    <div class="header">
      <h1>Global Intelligence Feed</h1>
      <p class="subtitle">Real-time analysis of military and political developments</p>
    </div>

    <NewsFilter @filter="handleFilter" />

    <div v-if="loading" class="loading">
      Loading intelligence data...
    </div>

    <div v-else-if="articles.length === 0" class="no-results">
      No reports found matching your criteria.
    </div>

    <div v-else class="news-grid">
      <NewsCard 
        v-for="article in articles" 
        :key="article.id" 
        :article="article" 
      />
    </div>

    <!-- Infinite scroll trigger -->
    <div ref="observerTarget" class="observer-target"></div>

    <div v-if="loading && articles.length > 0" class="loading-more">
        Loading more...
    </div>
  </div>
</template>

<script setup>
const { getArticles } = useNews();
const articles = ref([]);
const loading = ref(true);
const currentStart = ref(1);
const hasMore = ref(true);
const currentFilter = ref({});
const observerTarget = ref(null);
let observer = null;

const fetchArticles = async (isLoadMore = false) => {
  // if (loading.value && !isLoadMore) return; // Prevent initial double fetch
  if (!isLoadMore) loading.value = true;
  
  try {
    const start = isLoadMore ? currentStart.value : 1;
    const newArticles = await getArticles({ ...currentFilter.value, start });
    
    if (newArticles.length === 0) {
        hasMore.value = false;
        return;
    }

    if (isLoadMore) {
      articles.value = [...articles.value, ...newArticles];
    } else {
      articles.value = newArticles;
    }
    
    // Naver Search API limit or end of results
    if (start >= 100 || newArticles.length < 10) { 
        hasMore.value = false;
    } else {
        currentStart.value = start + 10; // Next batch
    }

  } catch (err) {
      console.error(err);
      hasMore.value = false;
  } finally {
    loading.value = false;
  }
};

const handleFilter = (filter) => {
  currentFilter.value = filter;
  currentStart.value = 1;
  hasMore.value = true;
  articles.value = [];
  fetchArticles(false);
};

const setupObserver = () => {
    if (observer) observer.disconnect();
    
    observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore.value && !loading.value) {
            fetchArticles(true);
        }
    }, {
        rootMargin: '200px', // Load before reaching bottom
        threshold: 0.1
    });

    if (observerTarget.value) {
        observer.observe(observerTarget.value);
    }
};

onMounted(() => {
  fetchArticles(false);
});

// Watch for target element to mount
watch(observerTarget, (el) => {
    if (el) setupObserver();
});
</script>

<style scoped>
.news-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.header {
  margin-bottom: 2.5rem;
  text-align: center;
}

h1 {
  font-size: 2.5rem;
  font-weight: 800;
  color: #111827;
  margin-bottom: 0.5rem;
  letter-spacing: -0.025em;
}

.subtitle {
  font-size: 1.1rem;
  color: #6b7280;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
}

.loading, .no-results, .loading-more {
  text-align: center;
  padding: 4rem;
  font-size: 1.1rem;
  color: #6b7280;
  background: #f9fafb;
  border-radius: 12px;
}

.loading-more {
    padding: 2rem;
    margin-top: 2rem;
}

.observer-target {
    height: 20px;
    margin-bottom: 20px;
}
</style>
