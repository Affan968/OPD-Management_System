'use client';

import { useCallback, useEffect, useState } from 'react';
import { useQueueUpdates } from '@/lib/socket';
import { api, type CurrentQueueResponse } from '@/lib/api';

export default function DisplayPage() {
  const [queue, setQueue] = useState<CurrentQueueResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const res = await api.token.current();
    if (res.success && res.data) {
      setQueue(res.data);
      setError(null);
    } else {
      setError(res.error || 'Failed to load queue');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 15000);
    return () => clearInterval(interval);
  }, [refresh]);

  useQueueUpdates(refresh);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-gray-400 text-xl">Loading queue...</div>
      </div>
    );
  }

  if (error || !queue) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-red-400 text-xl">{error || 'No queue data available'}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8 flex flex-col">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-2xl font-semibold text-gray-300">OPD Waiting Room</h1>
        <span
          className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
            queue.paused ? 'bg-amber-500/20 text-amber-400' : 'bg-green-500/20 text-green-400'
          }`}
        >
          {queue.paused ? 'Queue Paused' : queue.clinicStatus}
        </span>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-indigo-600/20 border-2 border-indigo-500 rounded-2xl p-10 flex flex-col items-center justify-center">
          <div className="text-indigo-300 text-lg uppercase tracking-widest mb-4">
            Now Serving
          </div>
          <div className="text-9xl font-mono font-bold">{queue.currentToken}</div>
          {queue.currentPatient && (
            <div className="text-2xl text-indigo-200 mt-6">{queue.currentPatient.patientName}</div>
          )}
        </div>

        <div className="bg-gray-800/50 border-2 border-gray-700 rounded-2xl p-10 flex flex-col items-center justify-center">
          <div className="text-gray-400 text-lg uppercase tracking-widest mb-4">Next Up</div>
          <div className="text-7xl font-mono font-bold text-gray-300">{queue.nextToken}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mt-8">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
          <div className="text-4xl font-bold">{queue.waitingPatients}</div>
          <div className="text-gray-400 text-sm uppercase tracking-wide mt-1">Waiting</div>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
          <div className="text-4xl font-bold text-red-400">{queue.emergencyPatients}</div>
          <div className="text-gray-400 text-sm uppercase tracking-wide mt-1">Emergency</div>
        </div>
      </div>
    </div>
  );
}
