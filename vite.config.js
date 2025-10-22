import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/sass/app.scss',
                'resources/css/app.css',
                'resources/js/app.js',
                'resources/js/frontend/frontend.js',
                'resources/js/axios.js',
            ],
            refresh: true,
            
        }),
    ],
     server: {
        host: '192.168.31.49',
        port: 3334,
        strictPort: true,
        hmr: {
            host: '192.168.31.49',
        },
        cors: true,
    },
});
