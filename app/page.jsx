import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <Image
          src="/hero-clinic-mobile.png"
          alt="Doctor and patients in a modern clinic"
          fill
          priority
          className="object-cover block md:hidden"
        />
        <Image
          src="/hero-clinic.png"
          alt="Doctor and patients in a modern clinic"
          fill
          priority
          className="object-cover hidden md:block"
        />
        <div className="absolute inset-0 bg-white/10" />

        <div className="relative max-w-7xl mx-auto px-6 py-28">
          <div className="text-center space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              OPD Queue Management
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Streamline your outpatient department with real-time queue management, instant patient notifications, and efficient doctor workflows.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link href="/patient/book">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white h-12 px-8">
                  Book Appointment
                </Button>
              </Link>
              <Link href="/patient/search">
                <Button
                  variant="outline"
                  className="border-2 border-teal-600 text-teal-600 hover:bg-teal-50 h-12 px-8"
                >
                  Check Your Token
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Features
            </h2>
            <p className="text-gray-600">
              Everything you need for efficient OPD management
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Link
              href="/patient/book"
              className="block bg-white p-8 rounded-lg text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-teal-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Digital Tokens
              </h3>
              <p className="text-gray-600 text-sm">
                Get instant token numbers upon booking appointment
              </p>
            </Link>

            {/* Feature 2 */}
            <Link
              href="/display"
              className="block bg-white p-8 rounded-lg text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-teal-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Live Queue
              </h3>
              <p className="text-gray-600 text-sm">
                Real-time queue updates and wait times for all patients
              </p>
            </Link>

            {/* Feature 3 */}
            <Link
              href="/patient/search"
              className="block bg-white p-8 rounded-lg text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-teal-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Instant Updates
              </h3>
              <p className="text-gray-600 text-sm">
                Get notified instantly when called for your appointment
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">
            © 2026 OPD Queue Management System. Streamlining patient care for better outcomes.
          </p>
        </div>
      </footer>
    </div>
  );
}
