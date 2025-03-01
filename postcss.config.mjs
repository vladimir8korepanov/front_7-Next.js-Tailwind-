/**@type {import('postcss-load-config').Config} */
const config = {
    plugins: {
        // '@tailwindcss/postcss': {}, //Новый плагин
        tailwindcss: {}, // 2802
        autoprefixer: {}, // добавление autoprefixer
    },
};

export default config;