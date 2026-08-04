'use client';

import { useEffect, useState } from 'react';
import { api, type ClinicResponse } from '@/lib/api';

export function ClinicHeader() {
  const [clinic, setClinic] = useState<NonNullable<ClinicResponse['clinic']> | null>(null);

  useEffect(() => {
    api.clinic.get().then((res) => {
      if (res.success && res.data?.clinic) {
        setClinic(res.data.clinic);
      }
    });
  }, []);

  if (!clinic) return null;

  const isOpen = String(clinic.status).toLowerCase() === 'open';

  return (
    <div className="bg-white border border-gray-200 rounded-lg px-4 py-3 mb-6 flex items-center justify-between text-sm">
      <div className="font-semibold text-gray-900">{clinic.name}</div>
      <div className="flex items-center gap-3 text-gray-600">
        {clinic.hours && <span>{clinic.hours}</span>}
        <span className={isOpen ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
          {clinic.status}
        </span>
      </div>
    </div>
  );
}
