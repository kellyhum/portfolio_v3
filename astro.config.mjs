// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import { remarkReadingTime } from "./remark-counts.mjs";
import { codeFrame } from "./src/lib/code-frame.mjs";

export default defineConfig({
    site: "https://lykel.dev",
    integrations: [react(), mdx()],
    vite: {
        plugins: [tailwindcss()],
    },
    markdown: {
        processor: unified({
            remarkPlugins: [remarkReadingTime],
            remarkRehype: {
                footnoteLabel: "notes",
                footnoteBackLabel: "back to text",
            },
        }),
        shikiConfig: {
            theme: "css-variables",
            transformers: [codeFrame()],
        },
    },
});
