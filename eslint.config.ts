import { defaultConfig, designPlugin, designRules } from "@caido/eslint-config";
import globals from "globals";

export default [
  ...defaultConfig({
    compat: false,
  }),
  {
    files: ["packages/frontend/**/*.{ts,vue}"],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },
  {
    files: ["packages/frontend/src/**/*.{ts,vue}"],
    plugins: { design: designPlugin },
    rules: designRules,
  },
  {
    files: ["packages/frontend/src/**/*.spec.ts"],
    rules: {
      "design/no-stock-color": "off",
      "design/no-raw-color": "off",
    },
  },
  {
    files: ["packages/frontend/src/components/tutorial/{AgentsIntro,FloatIntro}.vue"],
    rules: {
      "design/no-style-block": "off",
    },
  },
];
