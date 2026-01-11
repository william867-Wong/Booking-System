
import { Service, Staff, MessageTemplate, Customer } from './types';

export const INITIAL_SERVICES: Service[] = [
  { id: '1', name: 'Haircut & Styling', duration: 45, price: 50 },
  { id: '2', name: 'Full Coloring', duration: 120, price: 120 },
  { id: '3', name: 'Manicure', duration: 30, price: 25 },
  { id: '4', name: 'Pedicure', duration: 45, price: 35 },
  { id: '5', name: 'Facial Treatment', duration: 60, price: 80 },
  { id: '6', name: 'Relaxing Massage', duration: 60, price: 90 },
];

export const INITIAL_STAFF: Staff[] = [
  { id: '1', name: 'Elena Rodriguez', specialty: 'Master Stylist' },
  { id: '2', name: 'James Wilson', specialty: 'Color Expert' },
  { id: '3', name: 'Sarah Chen', specialty: 'Esthetician' },
  { id: '4', name: 'Marco Silva', specialty: 'Massage Therapist' },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'Sample Customer', phone: '+60122352488' },
  { id: 'c2', name: 'Alice Johnson', phone: '+60122352488' },
  { id: 'c3', name: 'Michael Smith', phone: '+60122352488' },
  { id: 'c4', name: 'Sophia Martinez', phone: '+60122352488' },
  { id: 'c5', name: 'David Brown', phone: '+60122352488' },
  { id: 'c6', name: 'Emma Wilson', phone: '+60122352488' }
];

export const DEFAULT_TEMPLATES: MessageTemplate[] = [
  {
    id: 't1',
    name: 'New Appointment Confirmation',
    type: 'confirmation',
    content: `Hello {customer_name}! 👋

Your appointment at {salon_name} has been confirmed:

📅 Date: {appointment_date}
⏰ Time: {appointment_time}
💆 Service: {service_name}
👤 Stylist: {stylist_name}
⏱️ Duration: {duration}
💰 Price: ${"{price}"}

📍 Address: {salon_address}

Please reply to confirm or let us know if you need to reschedule.

Looking forward to seeing you!`
  },
  {
    id: 't2',
    name: 'Appointment Reminder',
    type: 'reminder',
    content: `Hi {customer_name}! Just a friendly reminder of your appointment tomorrow at {salon_name}.

⏰ Time: {appointment_time}
💆 Service: {service_name}

We can't wait to see you! If you can't make it, please let us know at least 24 hours in advance.`
  }
];

export const SALON_INFO = {
  name: 'Glamour Haven',
  address: '123 Beauty Lane, Suite 100, West Hollywood, CA',
  phone: '+60122352488'
};

export const WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycby5jslcEGp8Vp7Nb_u2mXfjjMMggKluNNx_WnFLoshgTN8i_c5gix-4TFhmemTGBrnqEg/exec';
export const SPREADSHEET_URL = 'https://docs.google.com/spreadsheets/d/1x5T6q9HQ0msES6ma2ukwauLv1AdhzjQpEswvCvd1B38/edit?gid=0#gid=0';
