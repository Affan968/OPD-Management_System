export function isValidPatientName(name: string): boolean {
  return name.trim().length >= 3;
}

export function isValidPhone(phone: string): boolean {
  return /^03\d{9}$/.test(phone.trim());
}

export function isValidAge(age: number): boolean {
  return Number.isFinite(age) && age >= 1 && age <= 120;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}
