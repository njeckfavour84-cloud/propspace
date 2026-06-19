import { useState, useEffect } from 'react';
import api from '../api/axios';
import endpoints from '../api/endpoints';

export default function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProfile() {
      try {
        const res = await api.get(endpoints.users.profile, { signal: controller.signal });
        setProfile(res.data);
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError('Failed to load profile.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
    return () => controller.abort();
  }, []);

  return { profile, loading, error };
}
