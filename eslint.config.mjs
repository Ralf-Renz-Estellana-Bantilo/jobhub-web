import { FlatCompat } from "@eslint/eslintrc";
import reactCompiler from "eslint-plugin-react-compiler";

const compat = new FlatCompat({
    baseDirectory: import.meta.dirname,
});

const eslintConfig = [
    ...compat.extends("next/core-web-vitals", "next/typescript"),
    {
        plugins: {
            "react-compiler": reactCompiler,
        },
        rules: {
            "no-console": "error",
            "@typescript-eslint/no-unused-vars": "warn",
            "react-compiler/react-compiler": "error",
        },
    },
];

export default eslintConfig;
