'use client';

import { useState } from 'react';
import { BookingForm } from '@/components/BookingForm';
import { TokenDisplay } from '@/components/TokenDisplay';
import { ClinicHeader } from '@/components/ClinicHeader';
import type { TokenStatus } from '@/lib/api';

export default function BookPage() {
  const [result, setResult] = useState<{ data: TokenStatus; phone: string } | null>(null);

  const handleSuccess = (data: TokenStatus, phone: string) => {
    setResult({ data, phone });
  };

  if (result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white p-4 md:p-8">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Your Appointment</h1>
          <TokenDisplay data={result.data} phone={result.phone} onReset={() => setResult(null)} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white p-4 md:p-8">
      <div className="max-w-md mx-auto">
        <ClinicHeader />
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Book Appointment</h1>
        <p className="text-gray-600 text-center mb-8">
          Fill in your details to book a consultation
        </p>
        <div className="bg-white rounded-lg shadow-lg p-6 border border-indigo-100">
          <BookingForm onSuccess={handleSuccess} />
        </div>
      </div>
    </div>
  );
}
