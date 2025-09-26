import { useState, useEffect } from "react";
import { api } from "../services/api";

export default function useFetch(resource) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await api.get(`/${resource}`);
        if (mounted) setData(res.data);
      } catch (err) {
        if (mounted) setError(err.message || "Erro ao carregar");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, [resource]);

  return { data, setData, loading, error };
}
