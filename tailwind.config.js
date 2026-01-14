/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"], // Seus caminhos de arquivo
  theme: {
    extend: {
      fontFamily: {
        // 'sans' atualiza a fonte padrão do Tailwind
        space: ['Space Grotesk', 'sans-serif'],
         
      },
    },
  },
  plugins: [],
}