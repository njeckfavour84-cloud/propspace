import { useState, useEffect } from 'react';
import api from '../api/axios';
import endpoints from '../api/endpoints';

export default function useProperty(id) {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    async function fetchProperty() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(endpoints.properties.byId(id), {
          signal: controller.signal,
        });
        setProperty(res.data);
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError('Property not found or failed to load.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchProperty();

    return () => controller.abort();
  }, [id]);

  return { property, loading, error };
}
