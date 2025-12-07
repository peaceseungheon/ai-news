export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig();
    const query = getQuery(event);

    const clientId = config.naverClientId;
    const clientSecret = config.naverClientSecret;

    // Check if credentials are set
    if (!clientId || !clientSecret || clientId === 'YOUR_CLIENT_ID') {
        // Return mock data/error if strictly required, but let's throw friendly error
        throw createError({
            statusCode: 500,
            statusMessage: 'Naver Client ID/Secret not configured. Please set NAVER_CLIENT_ID and NAVER_CLIENT_SECRET in .env'
        });
    }

    // Build Naver Search query
    let searchTerms = [];

    // Add explicit keyword if provided
    if (query.keyword) {
        searchTerms.push(query.keyword);
    }

    // Add category as part of search term if provided and not 'All'
    if (query.category && query.category !== 'All') {
        searchTerms.push(query.category);
    }

    // Fallback if no params
    if (searchTerms.length === 0) {
        searchTerms.push('군사외교'); // Default "AI"
    }

    const queryString = searchTerms.join(' ');

    const apiHeaders = {
        'X-Naver-Client-Id': clientId,
        'X-Naver-Client-Secret': clientSecret
    };

    try {
        const response = await $fetch('https://openapi.naver.com/v1/search/news.json', {
            params: {
                query: queryString,
                display: 10,
                start: query.start || 1,
                sort: 'sim' // 'date' or 'sim'
            },
            headers: apiHeaders
        });

        if (!response.items) {
            return {
                articles: [],
                total: 0
            };
        }

        // Transform Naver Blog items to Article format
        const articles = response.items.map((item) => {
            // Remove HTML tags
            const cleanTitle = item.title.replace(/<[^>]*>?/gm, '').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
            const cleanDesc = item.description.replace(/<[^>]*>?/gm, '').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

            return {
                id: item.link,
                channel: item.channel,
                title: cleanTitle,
                link: item.link,
                summary: cleanDesc,
                content: cleanDesc,
                source: item.bloggername,
                publishedAt: item.pubDate ? formatNaverDate(item.pubDate) : new Date().toISOString(),
                imageUrl: item.link,
                category: query.category || 'General',
                region: 'KR',
                keywords: [],
                sentiment: 'Neutral',
                importanceScore: 50,
            };
        });

        return {
            articles: articles,
            total: response.total
        };

    } catch (error) {
        console.error('Naver API error:', error);
        throw createError({
            statusCode: error.response?.status || 500,
            statusMessage: error.message || 'Failed to fetch news from Naver'
        });
    }
});

function formatNaverDate(dateStr) {
    if (!dateStr || dateStr.length !== 8) return new Date().toISOString();
    const year = dateStr.substring(0, 4);
    const month = dateStr.substring(4, 6);
    const day = dateStr.substring(6, 8);
    return `${year}-${month}-${day}`;
}
