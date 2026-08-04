'use client';

import Link from 'next/link';
import { DoctorAuthForm } from '@/components/DoctorAuthForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-white p-4 md:p-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Doctor Login</h1>
          <p className="text-gray-600">Access your patient queue and dashboard</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border border-amber-100">
          <DoctorAuthForm mode="login" />

          <div className="mt-6 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-600">
              Don&apos;t have an account?{' '}
              <Link href="/doctor/register" className="text-amber-600 hover:text-amber-700 font-medium">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
