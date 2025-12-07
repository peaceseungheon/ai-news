<template>
  <div class="app-container">
    <nav class="main-nav">
      <div class="nav-content">
        <NuxtLink to="/" class="brand">AI News Intel</NuxtLink>
        <div class="links">
          <NuxtLink to="/news">News Feed</NuxtLink>
          <NuxtLink to="/analysis">Analysis</NuxtLink>
        </div>
      </div>
    </nav>
    <main>
      <NuxtPage />
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  background-color: #f3f4f6;
  color: #1f2937;
}

.main-nav {
  background: #1f2937;
  color: white;
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 50;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.nav-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  text-decoration: none;
  letter-spacing: -0.025em;
}

.links {
  display: flex;
  gap: 2rem;
}

.links a {
  color: #9ca3af;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.links a:hover, .links a.router-link-active {
  color: white;
}

main {
  min-height: calc(100vh - 64px);
}
</style>
