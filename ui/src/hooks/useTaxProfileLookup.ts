import { useState, useEffect, useCallback } from 'react';
import { TaxProfile } from '../types/costwand'; // Assuming TaxProfile is the lookup item
import { apiClient, ApiError } from '../api/apiClient.ts';

interface UseTaxProfileLookupResult {
  taxProfiles: TaxProfile[];
  loading: boolean;
  error: string | null;
  fetchTaxProfiles: () => Promise<void>;
}

export const useTaxProfileLookup = (): UseTaxProfileLookupResult => {
  const [taxProfiles, setTaxProfiles] = useState<TaxProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTaxProfiles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient<{ data: TaxProfile[] }>('/tax_profiles', { allPages: true });
      setTaxProfiles(response.data);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(`Failed to fetch tax profiles: ${err.message}`);
      } else {
        setError('An unknown error occurred while fetching tax profiles.');
      }
      setTaxProfiles([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTaxProfiles();
  }, [fetchTaxProfiles]);

  return {
    taxProfiles,
    loading,
    error,
    fetchTaxProfiles,
  };
};