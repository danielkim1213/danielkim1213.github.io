// Files in public/ are served next to index.html; BASE_URL is './' (see vite.config.js).
export const assetUrl = (file) => `${import.meta.env.BASE_URL}${file}`;
