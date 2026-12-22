import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import { defineConfig } from "vite";

// Nova 5 provides Vue and its own helpers as globals (as in laravel/nova-devtool).
const globals = {
    vue: "Vue",
    "laravel-nova": "LaravelNova",
    "laravel-nova-ui": "LaravelNovaUi",
};

const libs = {
    // The Nova tool and field, loaded by Nova as a script.
    tool: {
        entry: resolve(import.meta.dirname, "resources/js/tool.js"),
        name: "NovaFileManager",
        formats: ["umd"],
        fileName: () => "js/tool.js",
        cssFileName: "css/tool",
    },
    // The Browser components, for other Nova packages to import (package.json "module").
    package: {
        entry: resolve(import.meta.dirname, "resources/js/package.js"),
        formats: ["es"],
        fileName: () => "js/package.js",
        cssFileName: "css/tool", // same CSS as the tool build
    },
};

const lib = libs[process.env.LIB_NAME || "tool"];

export default defineConfig({
    plugins: [vue()],

    define: {
        "process.env.NODE_ENV": JSON.stringify("production"),
    },

    build: {
        outDir: resolve(import.meta.dirname, "dist"),
        // Both builds write to dist/: only the first one empties it.
        emptyOutDir: lib === libs.tool,
        target: "es2022",
        minify: true,
        cssCodeSplit: false,
        lib,
        rolldownOptions: {
            external: Object.keys(globals),
            output: { globals },
        },
    },
});
