const BASE_URL = 'https://www.tnfapmfra.com';

interface PageSeoOptions {
    title: string;
    description: string;
    path: string;
}

/**
 * Synchronizes document title, meta description, Open Graph tags, and canonical URL for the active route.
 */
export const setPageSeo = ({ title, description, path }: PageSeoOptions) => {
    const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
    const canonicalUrl = `${BASE_URL}${normalizedPath}`;

    document.title = title;

    const updates: Array<[string, string, string]> = [
        ['meta[name="description"]', 'content', description],
        ['meta[property="og:title"]', 'content', title],
        ['meta[property="og:description"]', 'content', description],
        ['meta[property="og:url"]', 'content', canonicalUrl],
        ['link[rel="canonical"]', 'href', canonicalUrl]
    ];

    updates.forEach(([selector, attr, value]) => {
        const el = document.querySelector(selector);
        if (el) {
            el.setAttribute(attr, value);
        }
    });
};
