// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig(({command})=>({
    site: 'https://Community-Alliance-of-Fresno.github.io',
    base: command === 'build' ? '/CAN-Landing-Page' : '/',
}));