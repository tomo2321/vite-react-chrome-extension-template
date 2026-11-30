import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import type { PluginOption } from "vite-plus";

// Vite plugin options may be nested arrays — flatten them recursively.
const flattenPlugins = (options: PluginOption[]): PluginOption[] =>
  options.flatMap((option) =>
    Array.isArray(option) ? flattenPlugins(option) : [option],
  );

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)", "../src/**/*.mdx"],
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-onboarding",
    "@storybook/addon-vitest",
    "@storybook/addon-mcp",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  viteFinal(config) {
    // Remove the CRXJS Chrome extension plugin — it is incompatible with
    // Storybook's builder and must not run outside of an extension build.
    const filtered = flattenPlugins(config.plugins ?? []).filter((plugin) => {
      if (!plugin || typeof plugin !== "object") return true;
      const p = plugin as { name?: string };
      return !p.name?.startsWith("crx");
    });
    return {
      ...config,
      plugins: [...filtered, tailwindcss()],
    };
  },
};

export default config;
