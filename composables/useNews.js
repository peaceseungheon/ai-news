export const useNews = () => {
    const getArticles = async (filter) => {
        try {
            // Build query parameters
            const params = new URLSearchParams();

            if (filter) {
                if (filter.category) {
                    params.append('category', filter.category);
                }
                if (filter.region) {
                    params.append('region', filter.region);
                }
                if (filter.keyword) {
                    params.append('keyword', filter.keyword);
                }
                if (filter.start) {
                    params.append('start', filter.start);
                }
            }

            const queryString = params.toString();
            const url = `/api/news${queryString ? '?' + queryString : ''}`;

            const response = await $fetch(url);
            return response.articles || [];
        } catch (error) {
            console.error('Failed to fetch news:', error);

            // Return fallback mock data if API fails
            return getFallbackArticles();
        }
    };

    const getArticleById = async (id) => {
        try {
            const response = await $fetch('/api/news');
            const articles = response.articles || [];
            return articles.find(a => a.id === id);
        } catch (error) {
            console.error('Failed to fetch article:', error);
            return null;
        }
    };

    return {
        getArticles,
        getArticleById
    };
};

// Fallback mock data in case API fails
function getFallbackArticles() {
    return [
        {
            id: '1',
            title: 'API Error - Using Fallback Data',
            summary: 'Unable to fetch real news. Please check your NewsAPI key configuration in .env file.',
            content: 'This is fallback content shown when the API is unavailable.',
            source: 'System',
            publishedAt: new Date().toISOString(),
            imageUrl: 'https://placehold.co/600x400?text=API+Error',
            category: 'Politics',
            region: 'Global',
            keywords: ['Error', 'Configuration'],
            sentiment: 'Neutral',
            importanceScore: 50
        }
    ];
}
