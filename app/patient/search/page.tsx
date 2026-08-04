'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TokenDisplay } from '@/components/TokenDisplay';
import { isValidPhone } from '@/lib/validation';
import { api, type TokenStatus } from '@/lib/api';

export default function SearchPage() {
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TokenStatus | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPhoneError(null);

    if (!isValidPhone(phone)) {
      setPhoneError('Phone must be 11 digits starting with 03 (e.g. 03001234567)');
      return;
    }

    setLoading(true);
    const res = await api.token.search(phone);
    setLoading(false);

    if (res.success && res.data) {
      setResult(res.data);
    } else {
      setError(res.error || 'No active token found');
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white p-4 md:p-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Check Your Token</h1>
        <p className="text-gray-600 text-center mb-8">
          Enter your phone number to see queue status
        </p>

        {!result ? (
          <div className="bg-white rounded-lg shadow-lg p-6 border border-indigo-100">
            <form onSubmit={handleSearch} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
                  placeholder="03001234567"
                  disabled={loading}
                  className="w-full"
                />
                {phoneError && (
                  <p className="text-xs text-red-600 mt-1">{phoneError}</p>
                )}
              </div>

              {error && <div className="text-sm text-red-600 font-medium">{error}</div>}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700"
              >
                {loading ? 'Searching...' : 'Search'}
              </Button>
            </form>
          </div>
        ) : (
          <div className="space-y-4">
            <TokenDisplay data={result} phone={phone} onReset={reset} />
          </div>
        )}
      </div>
    </div>
  );
}
