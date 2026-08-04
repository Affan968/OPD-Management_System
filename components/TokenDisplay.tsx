'use client';

import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useQueueUpdates } from '@/lib/socket';
import { api, type TokenStatus } from '@/lib/api';

interface TokenDisplayProps {
  data: TokenStatus;
  phone: string;
  onReset: () => void;
}

export function TokenDisplay({ data, phone, onReset }: TokenDisplayProps) {
  const [token, setToken] = useState<TokenStatus>(data);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setToken(data);
    setNotFound(false);
  }, [data]);

  const refresh = useCallback(async () => {
    const result = await api.token.search(phone);
    if (result.success && result.data) {
      setToken(result.data);
      setNotFound(false);
    } else {
      setNotFound(true);
    }
  }, [phone]);

  useQueueUpdates(refresh);

  useEffect(() => {
    const interval = setInterval(refresh, 30000);
    return () => clearInterval(interval);
  }, [refresh]);

  if (notFound) {
    return (
      <div className="space-y-4">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-700">
          No active token found
        </div>
        <Button onClick={onReset} variant="outline" className="w-full">
          Back
        </Button>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    Waiting: 'bg-blue-100 text-blue-900',
    Current: 'bg-amber-100 text-amber-900',
    Completed: 'bg-green-100 text-green-900',
    Cancelled: 'bg-red-100 text-red-700',
    Skipped: 'bg-gray-200 text-gray-700',
  };

  const isAlmostYourTurn = token.status === 'Waiting' && Number(token.estimatedTime) <= 45;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-6 text-center">
        <div className="text-sm text-indigo-600 font-medium mb-2">Your Token</div>
        <div className="text-6xl font-mono font-bold text-indigo-900 mb-4">
          {token.tokenNumber}
        </div>
        <div className="text-lg text-indigo-700">{token.patientName}</div>
        {token.emergency && (
          <div className="mt-2 inline-block bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded-full">
            Emergency
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">
            People Ahead
          </div>
          <div className="text-3xl font-bold text-gray-900">{token.peopleAhead}</div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">
            Your Turn In
          </div>
          <div className="text-3xl font-bold text-gray-900">
            {token.estimatedTime === 0 ? 'Now' : `${token.estimatedTime} mins`}
          </div>
        </div>
      </div>

      {isAlmostYourTurn && (
        <div className="bg-amber-50 border-2 border-amber-400 rounded-lg p-4 text-center">
          <p className="text-sm font-semibold text-amber-900">
            Your number is almost here — please head to the clinic now.
          </p>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Currently Serving:</span>
          <span className="text-gray-900 font-medium">#{token.currentToken}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-600">Status:</span>
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              statusColors[token.status] || 'bg-gray-100 text-gray-900'
            }`}
          >
            {token.status === 'in-progress' ? 'Being Attended' : token.status}
          </span>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          {token.status === 'completed'
            ? 'Your appointment has been completed. Thank you for visiting!'
            : token.status === 'in-progress'
              ? 'You are now being attended to. Please proceed to the counter.'
              : 'Please wait for your turn. We will call you when ready.'}
        </p>
      </div>

      <Button onClick={onReset} variant="outline" className="w-full">
        Back
      </Button>
    </div>
  );
}
