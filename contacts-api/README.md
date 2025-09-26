# Contacts — Collection (Vite + React)

**Como usar (local):**
1. `npm install`
2. Crie um arquivo `.env` na raiz com a linha:
   `VITE_API_BASE_URL="https://seu.mockapi.io/api"`
   (se não quiser criar, o projeto já vem com um valor padrão público)
3. `npm run dev`
4. Abra `http://localhost:5173`

**Como usar (CodeSandbox):**
- Importe o projeto (Upload ZIP ou importar do GitHub).
- Se necessário, abra *Environment Variables* e adicione `VITE_API_BASE_URL` com o endpoint do seu MockAPI.
- Ou edite `src/services/api.js` direto no editor e coloque seu URL.

**O que foi corrigido neste ZIP:** adicionado `index.html` (necessário para o Vite iniciar), `.gitignore`, README e ajuste para a leitura da variável `VITE_API_BASE_URL`. Se ainda tiver erro, cole o erro do console/terminal aqui que eu te ajudo a corrigir.
