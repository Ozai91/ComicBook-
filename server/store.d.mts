import type { Plugin } from 'vite';
export function storePlugin(catalog: { id: number; title: string; price: number }[]): Plugin;
