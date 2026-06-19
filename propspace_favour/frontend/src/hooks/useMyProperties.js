import { useState, useEffect } from 'react';
import api from '../api/axios';
import endpoints from '../api/endpoints';

export default function useMyProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchMyProperties() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(endpoints.properties.mine, {
          signal: controller.signal,
        });
        setProperties(res.data);
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError('Failed to load your listings. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchMyProperties();

    return () => controller.abort();
  }, []);

  function removeProperty(id) {
    setProperties((prev) => prev.filter((p) => p._id !== id));
  }

  function updateProperty(id, changes) {
    setProperties((prev) => prev.map((p) => p._id === id ? { ...p, ...changes } : p));
  }

  return { properties, loading, error, removeProperty, updateProperty };
}
