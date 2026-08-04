'use client';

import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useQueueUpdates } from '@/lib/socket';
import { api, type DashboardResponse, type WaitingPatient } from '@/lib/api';

function patientId(p: WaitingPatient): string {
  return p.id ?? p._id ?? String(p.tokenNumber);
}

export function QueueBoard() {
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [patients, setPatients] = useState<WaitingPatient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const [dashRes, waitRes] = await Promise.all([api.token.dashboard(), api.token.waiting()]);

    if (dashRes.success && dashRes.data) {
      setDashboard(dashRes.data);
      setError(null);
    } else {
      setError(dashRes.error || 'Failed to load dashboard');
    }

    if (waitRes.success && waitRes.data) {
      setPatients(
        [...waitRes.data.patients].sort(
          (a, b) => Number(b.emergency) - Number(a.emergency) || a.tokenNumber - b.tokenNumber
        )
      );
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    const interval = setInterval(refresh, 30000);
    return () => clearInterval(interval);
  }, [refresh]);

  useQueueUpdates(refresh);

  const handleNext = async () => {
    setActionLoading('next');
    const res = await api.token.next();
    if (!res.success) setError(res.error || 'Failed to call next patient');
    await refresh();
    setActionLoading(null);
  };

  const handleSkip = async () => {
    setActionLoading('skip');
    const res = await api.token.skip();
    if (!res.success) setError(res.error || 'Failed to skip patient');
    await refresh();
    setActionLoading(null);
  };

  const handlePauseResume = async () => {
    setActionLoading('pause');
    const res = dashboard?.paused ? await api.token.resume() : await api.token.pause();
    if (!res.success) setError(res.error || 'Failed to update clinic status');
    await refresh();
    setActionLoading(null);
  };

  const handleCancel = async (id: string) => {
    setActionLoading(id);
    const res = await api.token.cancel(id);
    if (!res.success) setError(res.error || 'Failed to cancel token');
    await refresh();
    setActionLoading(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading queue...</div>
      </div>
    );
  }

  if (error && !dashboard) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
        {error}
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-gray-600">
        No queue data available
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 text-center border border-blue-200">
          <div className="text-2xl font-bold text-blue-900">{dashboard.waitingPatients}</div>
          <div className="text-xs text-blue-700 uppercase tracking-wide mt-1">Waiting</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 text-center border border-green-200">
          <div className="text-2xl font-bold text-green-900">{dashboard.completedPatients}</div>
          <div className="text-xs text-green-700 uppercase tracking-wide mt-1">Completed</div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 text-center border border-red-200">
          <div className="text-2xl font-bold text-red-900">{dashboard.emergencyPatients}</div>
          <div className="text-xs text-red-700 uppercase tracking-wide mt-1">Emergency</div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4 text-center border border-amber-200">
          <div className="text-2xl font-bold text-amber-900">{dashboard.totalPatients}</div>
          <div className="text-xs text-amber-700 uppercase tracking-wide mt-1">Total</div>
        </div>
      </div>

      {/* Clinic status / pause control */}
      <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">Clinic Status</div>
          <div className="font-semibold text-gray-900">
            {dashboard.paused ? 'Paused' : dashboard.clinicStatus}
          </div>
        </div>
        <Button
          onClick={handlePauseResume}
          disabled={actionLoading === 'pause'}
          variant="outline"
          className={dashboard.paused ? 'text-green-700 border-green-300' : 'text-amber-700 border-amber-300'}
        >
          {actionLoading === 'pause' ? 'Updating...' : dashboard.paused ? 'Resume Queue' : 'Pause Queue'}
        </Button>
      </div>

      {/* Current Patient */}
      <div className="bg-amber-50 border-2 border-amber-400 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="text-xs text-amber-600 uppercase tracking-wide font-semibold">
            Now Attending
          </div>
          <span className="text-xs text-amber-600">Next: #{dashboard.nextToken}</span>
        </div>
        {dashboard.currentPatient ? (
          <>
            <div className="text-2xl font-bold text-amber-900 mb-1">
              #{dashboard.currentPatient.tokenNumber}
            </div>
            <div className="text-sm text-amber-800 mb-4">{dashboard.currentPatient.patientName}</div>
          </>
        ) : (
          <div className="text-sm text-amber-800 mb-4">No patient currently being attended</div>
        )}
        <div className="flex gap-2">
          <Button
            onClick={handleNext}
            disabled={actionLoading === 'next' || actionLoading === 'skip' || dashboard.paused}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700"
          >
            {actionLoading === 'next' ? 'Calling...' : 'Call Next Patient'}
          </Button>
          {dashboard.currentPatient && (
            <Button
              onClick={handleSkip}
              disabled={actionLoading === 'next' || actionLoading === 'skip' || dashboard.paused}
              variant="outline"
              className="text-amber-700 border-amber-300"
            >
              {actionLoading === 'skip' ? 'Skipping...' : 'Skip (No Show)'}
            </Button>
          )}
        </div>
      </div>

      {/* Queue List */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">
          Waiting Queue ({patients.length})
        </h3>

        {patients.length === 0 ? (
          <div className="bg-gray-50 rounded-lg p-4 text-center text-gray-500">
            No patients waiting
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {patients.map((p) => {
              const id = patientId(p);
              return (
                <div
                  key={id}
                  className="bg-white border border-gray-200 rounded-lg p-3 flex items-center justify-between hover:shadow-md transition-shadow"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono font-bold bg-indigo-100 text-indigo-900 px-2 py-1 rounded">
                        #{p.tokenNumber}
                      </span>
                      {p.emergency && (
                        <span className="text-xs font-semibold bg-red-100 text-red-700 px-2 py-1 rounded">
                          Emergency
                        </span>
                      )}
                    </div>
                    <div className="font-medium text-gray-900 text-sm truncate">{p.patientName}</div>
                    <div className="text-xs text-gray-500">
                      {p.phone} · {p.age} · {p.gender}
                    </div>
                  </div>

                  <Button
                    onClick={() => handleCancel(id)}
                    disabled={actionLoading === id}
                    size="sm"
                    variant="outline"
                    className="ml-2 text-red-600 hover:text-red-700"
                  >
                    {actionLoading === id ? '...' : 'Cancel'}
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
