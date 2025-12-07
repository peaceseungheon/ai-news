<template>
  <div class="news-filter">
    <div class="filter-group">
      <label>Region</label>
      <select v-model="filters.region" @change="emitFilter">
        <option value="">All Regions</option>
        <option v-for="region in regions" :key="region" :value="region">{{ region }}</option>
      </select>
    </div>

    <div class="filter-group">
      <label>Category</label>
      <select v-model="filters.category" @change="emitFilter">
        <option value="">All Categories</option>
        <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
      </select>
    </div>

    <div class="filter-group search">
      <label>Search</label>
      <input 
        type="text" 
        v-model="filters.keyword" 
        placeholder="Search keywords..." 
        @input="emitFilter"
      />
    </div>
  </div>
</template>

<script setup>
const regions = ['North America', 'Europe', 'Asia', 'Middle East', 'Africa', 'South America'];
const categories = ['Politics', 'Military', 'Economy', 'Technology'];

const filters = reactive({
  region: '',
  category: '',
  keyword: ''
});

const emit = defineEmits(['filter']);

// Debounce search input
let timeout;
const emitFilter = () => {
  clearTimeout(timeout);
  timeout = setTimeout(() => {
    emit('filter', { ...filters });
  }, 300);
};
</script>

<style scoped>
.news-filter {
  display: flex;
  gap: 1.5rem;
  background: #fff;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 200px;
}

.filter-group.search {
  flex-grow: 1;
}

label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
}

select, input {
  padding: 0.625rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
}

select:focus, input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.1);
}
</style>
