'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { isValidPatientName, isValidPhone, isValidAge } from '@/lib/validation';
import { api, type TokenStatus } from '@/lib/api';

interface BookingFormProps {
  onSuccess: (data: TokenStatus, phone: string) => void;
}

interface FieldErrors {
  patientName?: string;
  phone?: string;
  age?: string;
  gender?: string;
}

export function BookingForm({ onSuccess }: BookingFormProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [emergency, setEmergency] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(e.target.value.replace(/\D/g, '').slice(0, 11));
  };

  const validateForm = (): boolean => {
    const errors: FieldErrors = {};
    if (!isValidPatientName(patientName)) {
      errors.patientName = 'Name must be at least 3 characters';
    }
    if (!isValidPhone(phone)) {
      errors.phone = 'Phone must be 11 digits starting with 03 (e.g. 03001234567)';
    }
    const ageNum = Number(age);
    if (!age || !isValidAge(ageNum)) {
      errors.age = 'Age must be between 1 and 120';
    }
    if (!gender) {
      errors.gender = 'Please select a gender';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) return;

    setLoading(true);
    const result = await api.token.reserve({
      patientName: patientName.trim(),
      phone,
      age: Number(age),
      gender,
      emergency,
    });

    if (result.success && result.data) {
      onSuccess(result.data, phone);
    } else {
      setError(result.error || 'Booking failed');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name
        </label>
        <Input
          type="text"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          placeholder="John Doe"
          disabled={loading}
          className="w-full"
        />
        {fieldErrors.patientName && (
          <p className="text-xs text-red-600 mt-1">{fieldErrors.patientName}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number
        </label>
        <Input
          type="tel"
          value={phone}
          onChange={handlePhoneChange}
          placeholder="03001234567"
          disabled={loading}
          className="w-full"
        />
        {fieldErrors.phone && (
          <p className="text-xs text-red-600 mt-1">{fieldErrors.phone}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Age
          </label>
          <Input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="30"
            min={1}
            max={120}
            disabled={loading}
            className="w-full"
          />
          {fieldErrors.age && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.age}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gender
          </label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            disabled={loading}
            className="w-full h-8 px-2.5 py-1 text-sm rounded-lg border border-input bg-transparent outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {fieldErrors.gender && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.gender}</p>
          )}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input
          type="checkbox"
          checked={emergency}
          onChange={(e) => setEmergency(e.target.checked)}
          disabled={loading}
          className="h-4 w-4 rounded border-gray-300"
        />
        This is an emergency
      </label>

      {error && <div className="text-sm text-red-600 font-medium">{error}</div>}

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-700"
      >
        {loading ? 'Booking...' : 'Book Appointment'}
      </Button>
    </form>
  );
}
