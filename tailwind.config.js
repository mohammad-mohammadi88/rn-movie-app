/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                darkAccent: "#AB8BFF",
                accentText: "#A8B5D8",
                secondary: "#151312",
                primary: "#030014",
                ratingBox: "#221F3D",
                searchBar: "#0F0D23",
                text: "#9CA4AB",
                secondaryText: "#D6C7FF",
            },
        },
    },
    plugins: [],
};
