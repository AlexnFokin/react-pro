import js from "@eslint/js";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import importPlugin from "eslint-plugin-import";
import boundaries from "eslint-plugin-boundaries";
import tsParser from "@typescript-eslint/parser";
import prettier from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";

export default [
    js.configs.recommended,

    {
        files: ["**/*.{js,jsx,ts,tsx}"],

        languageOptions: {
            parser: tsParser,
            ecmaVersion: 2020,
            sourceType: "module",
            parserOptions: {
                projectService: {
                    allowDefaultProject: ["*.config.js", "*.config.ts"],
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

            "boundaries/elements": [
                { type: "shared", pattern: "src/shared/*" },
                { type: "entities", pattern: "src/entities/*" },
                { type: "features", pattern: "src/features/*" },
                { type: "widgets", pattern: "src/widgets/*" },
                { type: "pages", pattern: "src/pages/*" },
                { type: "app", pattern: "src/app/*" },
            ],
        },

        rules: {
            ...react.configs.recommended.rules,
            ...reactHooks.configs.recommended.rules,
            ...jsxA11y.configs.recommended.rules,
            ...importPlugin.configs.recommended.rules,

            "boundaries/element-types": [
                "error",
                {
                    default: "disallow",
                    rules: [
                        { from: "features", allow: ["shared", "entities"] },
                        { from: "entities", allow: ["shared"] },
                        { from: "widgets", allow: ["shared", "features", "entities"] },
                        { from: "pages", allow: ["widgets", "features", "entities", "shared"] },
                    ],
                },
            ],
            "prettier/prettier": "warn",
        },
    },

    prettier,
];