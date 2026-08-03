'use client';

import Link from 'next/link';
import { DoctorAuthForm } from '@/components/DoctorAuthForm';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-white p-4 md:p-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Doctor Registration</h1>
          <p className="text-gray-600">Create your account to manage your patient queue</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border border-amber-100">
          <DoctorAuthForm mode="register" />

          <div className="mt-6 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link href="/doctor/login" className="text-amber-600 hover:text-amber-700 font-medium">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
