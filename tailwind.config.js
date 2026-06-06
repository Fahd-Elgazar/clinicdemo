export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        navy: { 50:"#f0f4ff", 100:"#dce6ff", 200:"#b8ccff", 300:"#7ea3ff", 400:"#3d6cff", 500:"#1340e8", 600:"#0a2dc7", 700:"#0a24a1", 800:"#0e1f82", 900:"#111c6a", 950:"#0a1040" },
        teal: { 400:"#2dd4bf", 500:"#14b8a6", 600:"#0d9488" },
        gold: { 400:"#fbbf24", 500:"#f59e0b" },
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: { from:{ opacity:0, transform:"translateY(30px)" }, to:{ opacity:1, transform:"translateY(0)" } },
        fadeIn: { from:{ opacity:0 }, to:{ opacity:1 } },
        float: { "0%,100%":{ transform:"translateY(0px)" }, "50%":{ transform:"translateY(-8px)" } },
      }
    }
  },
  plugins: []
}
