const config = {
  workspaces: {
    ".": {
      entry: ["caido.config.ts"],
      ignoreDependencies: ["tailwindcss"],
    },
    "packages/backend": {
      project: ["src/**/*.ts"],
      ignoreDependencies: ["caido"],
    },
    "packages/frontend": {
      entry: ["src/index.ts"],
      project: ["src/**/*.{ts,tsx,vue}"],
      ignoreDependencies: ["@caido/tokens"],
    },
  },
};

export default config;
