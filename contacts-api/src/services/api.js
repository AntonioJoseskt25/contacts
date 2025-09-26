import axios from "axios";

/**
 * Configuração da API:
 * - Local: crie arquivo .env com VITE_API_BASE_URL="https://seu.mockapi.io/api"
 * - CodeSandbox: adicione Environment Variable VITE_API_BASE_URL
 * 
 * O projeto usa um fallback público para que rode imediatamente sem configuração.
 */
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://68d4448a214be68f8c68de5f.mockapi.io/api";

export const api = axios.create({
  baseURL: BASE_URL
});
