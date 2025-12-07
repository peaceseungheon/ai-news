import { load } from 'cheerio';

export default defineEventHandler(async (event) => {
    const query = getQuery(event);
    const url = query.url;

    if (!url) {
        throw createError({
            statusCode: 400,
            statusMessage: 'URL parameter is required'
        });
    }

    try {
        const html = await $fetch(url);
        const $ = load(html);

        // Selectors for common Korean news sites (especially Naver News)
        const selectors = [
            '#dic_area',       // Naver News
            '#articeBody',     // Some generic Naver Sports/Etc
            '.news_end',       // Generic
            'article',         // HTML5
            '.article_body'    // Generic
        ];

        let content = '';
        let title = $('title').text() || '';
        let image = $('meta[property="og:image"]').attr('content') || '';
        let source = $('meta[property="og:site_name"]').attr('content') || '';
        let publishedAt = $('meta[property="article:published_time"]').attr('content') ||
            $('meta[name="date"]').attr('content') || $('span ._ARTICLE_DATE_TIME').attr('class') || '';

        // Try to find the content using known selectors
        for (const selector of selectors) {
            const element = $(selector);
            if (element.length > 0) {
                // Remove unwanted elements
                element.find('script, style, iframe, .img_desc, .end_photo_org').remove();

                // Get text or HTML - let's keep some structure like paragraphs
                content = element.html();

                // If we found content, we can stop
                if (content && content.length > 100) break;
            }
        }

        // Fallback: Try to find the largest block of text if selectors failed
        if (!content) {
            const description = $('meta[name="description"]').attr('content') ||
                $('meta[property="og:description"]').attr('content') ||
                'Failed to extract content automatically.';
            content = `<p>${description}</p><p>Could not parse full article content automatically. Please click the original link to read more.</p>`;
        }

        return {
            title,
            content,
            image,
            url,
            source,
            publishedAt
        };

    } catch (error) {
        console.error('Scraping error:', error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to scrape URL'
        });
    }
});
