import { withoutVitePlugins } from "@storybook/builder-vite";
import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
    stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
    addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
    framework: "@storybook/react-vite",
    core: {
        builder: "@storybook/builder-vite"
    },
    async viteFinal(config) {
        config.plugins = await withoutVitePlugins(config.plugins, ["unplugin-dts"]);

        return config;
    },
    storySorts: [{ order: ["Introduction", "Demo", "Foundations", "Designsystemet", "Icons", "Components", "*"] }]
});
