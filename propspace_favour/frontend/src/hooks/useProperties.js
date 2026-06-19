import { useState, useEffect } from 'react';
import api from '../api/axios';
import endpoints from '../api/endpoints';

export default function useProperties(filters = {}) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProperties() {
      setLoading(true);
      setError(null);
      try {
        const params = {};
        if (filters.city) params.city = filters.city;
        if (filters.type) params.type = filters.type;
        if (filters.minPrice) params.minPrice = filters.minPrice;
        if (filters.maxPrice) params.maxPrice = filters.maxPrice;

        const res = await api.get(endpoints.properties.all, {
          params,
          signal: controller.signal,
        });
        setProperties(res.data);
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError('Failed to load properties. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchProperties();

    return () => controller.abort();
  }, [filters.city, filters.type, filters.minPrice, filters.maxPrice]);

  return { properties, loading, error };
}
