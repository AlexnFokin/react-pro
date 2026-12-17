import js from "@eslint/js";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import importPlugin from "eslint-plugin-import";
import boundaries from "eslint-plugin-boundaries";
import tsParser from "@typescript-eslint/parser";
import prettier from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";
import globals from "globals"; // 1. Добавлен импорт globals

export default [
    { ignores: ["dist/**", "node_modules/**"] },
    js.configs.recommended,
    {
        files: ["**/*.{js,jsx,ts,tsx}"],
        languageOptions: {
            parser: tsParser,
            ecmaVersion: 2020,
            sourceType: "module",
            globals: {
                ...globals.browser,
            },
            parserOptions: {
                projectService: {
                    allowDefaultProject: ["*.config.js"],
                },
                tsconfigRootDir: import.meta.dirname,
            },
        },
        plugins: {
            react,
            "react-hooks": reactHooks,
            "jsx-a11y": jsxA11y,
            import: importPlugin,
            boundaries,
            prettier: prettierPlugin,
        },
        settings: {
            react: {
                version: "detect",
            },
            "import/resolver": {
                typescript: {
                    alwaysTryTypes: true,
                    project: "./tsconfig.app.json",
                },
                node: {
                    extensions: [".js", ".jsx", ".ts", ".tsx"],
                },
            },
            "boundaries/elements": [
                { type: "shared", pattern: "src/shared/*" },
                { type: "entities", pattern: "src/entities/*" },
                { type: "features", pattern: "src/features/*" },
                { type: "widgets", pattern: "src/widgets/*" },
                { type: "pages", pattern: "src/pages/*" },
                { type: "app", pattern: "src/app", mode: "full" },
            ],
        },
        rules: {
            ...react.configs.recommended.rules,
            ...reactHooks.configs.recommended.rules,
            ...jsxA11y.configs.recommended.rules,
            ...importPlugin.configs.recommended.rules,
            "react/react-in-jsx-scope": "off",
            "boundaries/dependencies": [
                "error",
                {
                    default: "disallow",
                    policies: [
                        {
                            from: { element: { type: "features" } },
                            allow: { to: { element: { types: ["shared", "entities"] } } },
                        },
                        {
                            from: { element: { type: "entities" } },
                            allow: { to: { element: { type: "shared" } } },
                        },
                        {
                            from: { element: { type: "widgets" } },
                            allow: {
                                to: { element: { types: ["shared", "features", "entities"] } },
                            },
                        },
                        {
                            from: { element: { type: "pages" } },
                            allow: {
                                to: {
                                    element: {
                                        types: ["widgets", "features", "entities", "shared"],
                                    },
                                },
                            },
                        },
                        {
                            from: { element: { type: "shared" } },
                            allow: { to: { element: { type: "shared" } } },
                        },
                        {
                            from: { element: { type: "app" } },
                            allow: {
                                to: {
                                    element: {
                                        types: [
                                            "app",
                                            "pages",
                                            "widgets",
                                            "features",
                                            "entities",
                                            "shared",
                                        ],
                                    },
                                },
                            },
                        },
                    ],
                },
            ],
            "no-undef": "off",
            "prettier/prettier": "warn",
            "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
        },
    },
    prettier,
];
