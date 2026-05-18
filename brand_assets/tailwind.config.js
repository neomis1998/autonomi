/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        "brand-cream":     "#F5F0E8",  // רקע ראשי
        "brand-sand":      "#D4C5A9",  // רקע משני, כרטיסים, dividers
        "brand-espresso":  "#2C1810",  // טיפוגרפיה ראשית, כותרות
        "brand-burgundy":  "#8B3A52",  // Accent — CTA, לינקים, הדגשות
        "brand-burgundy-dark": "#6B2A3E", // Hover / Focus state
      },

      fontFamily: {
        heading: ["Assistant", "sans-serif"], // כותרות H1–H3, כפתורים
        body:    ["Heebo",     "sans-serif"], // גוף טקסט, פסקאות
      },

      fontSize: {
        "hero":    ["3.5rem",  { lineHeight: "1.15", fontWeight: "700" }], // 56px
        "h1":      ["3rem",    { lineHeight: "1.2",  fontWeight: "700" }], // 48px
        "h2":      ["2.25rem", { lineHeight: "1.3",  fontWeight: "700" }], // 36px
        "h3":      ["1.5rem",  { lineHeight: "1.4",  fontWeight: "600" }], // 24px
        "body-lg": ["1.125rem",{ lineHeight: "1.7",  fontWeight: "400" }], // 18px
        "body":    ["1rem",    { lineHeight: "1.7",  fontWeight: "400" }], // 16px
        "small":   ["0.875rem",{ lineHeight: "1.6",  fontWeight: "400" }], // 14px
      },

      borderRadius: {
        brand: "12px",     // כרטיסים, כפתורים
        "brand-lg": "20px",
      },

      boxShadow: {
        "brand-soft": "0 4px 24px rgba(44, 24, 16, 0.08)",
        "brand-card": "0 2px 12px rgba(44, 24, 16, 0.06)",
      },

      spacing: {
        section: "96px", // ריווח בין sections בדף
      },
    },
  },

  plugins: [],
};
