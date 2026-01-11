
export enum AppointmentStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  REMINDER_SENT = 'reminder_sent'
}

export interface Service {
  id: string;
  name: string;
  duration: number; // in minutes
  price: number;
}

export interface Staff {
  id: string;
  name: string;
  specialty: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  notes?: string;
}

export interface Appointment {
  id: string;
  customerId: string;
  serviceId: string;
  staffId: string;
  date: string; // ISO string
  time: string; // "HH:mm"
  status: AppointmentStatus;
  notes?: string;
}

export interface MessageTemplate {
  id: string;
  name: string;
  content: string;
  type: 'confirmation' | 'reminder' | 'reschedule' | 'cancellation';
}

export type View = 'dashboard' | 'appointments' | 'customers' | 'settings';
