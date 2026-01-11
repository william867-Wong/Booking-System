
import { Appointment, Customer, Service, Staff, MessageTemplate } from '../types';
import { SALON_INFO } from '../constants';

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Normalizes a time string to HH:mm format (e.g., "10 AM", "10:00:00", "10" -> "10:00")
 */
export const normalizeTime = (timeStr: any): string => {
  if (!timeStr) return "10:00";
  
  // Convert to string and clean
  let clean = timeStr.toString().trim().toLowerCase();
  
  // Handle empty or invalid
  if (!clean) return "10:00";

  // Handle AM/PM formats
  if (clean.includes('am') || clean.includes('pm')) {
    const isPm = clean.includes('pm');
    const timePart = clean.replace(/[ap]m/g, '').trim();
    const parts = timePart.split(':');
    let hours = parseInt(parts[0], 10);
    const mins = (parts[1] || '00').padStart(2, '0');
    
    if (isPm && hours < 12) hours += 12;
    if (!isPm && hours === 12) hours = 0;
    
    return `${hours.toString().padStart(2, '0')}:${mins.slice(0, 2)}`;
  }
  
  // Handle HH:mm or HH formats
  const parts = clean.split(':');
  const hours = parseInt(parts[0], 10);
  if (isNaN(hours)) return "10:00";
  
  const hStr = hours.toString().padStart(2, '0');
  const mStr = (parts[1] || '00').padStart(2, '0');
  
  return `${hStr}:${mStr.slice(0, 2)}`;
};

export const generateWhatsAppLink = (
  phone: string,
  template: string,
  data: {
    customer: Customer;
    service: Service;
    staff: Staff;
    appointment: Appointment;
  }
) => {
  let message = template
    .replace(/{customer_name}/g, data.customer.name)
    .replace(/{service_name}/g, data.service.name)
    .replace(/{appointment_date}/g, new Date(data.appointment.date).toLocaleDateString())
    .replace(/{appointment_time}/g, data.appointment.time)
    .replace(/{stylist_name}/g, data.staff.name)
    .replace(/{salon_name}/g, SALON_INFO.name)
    .replace(/{salon_address}/g, SALON_INFO.address)
    .replace(/{duration}/g, `${data.service.duration} mins`)
    .replace(/{price}/g, formatCurrency(data.service.price));

  const encodedMessage = encodeURIComponent(message);
  const cleanPhone = phone.replace(/\D/g, '');
  
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case 'confirmed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'cancelled': return 'bg-rose-100 text-rose-700 border-rose-200';
    case 'completed': return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'reminder_sent': return 'bg-purple-100 text-purple-700 border-purple-200';
    default: return 'bg-slate-100 text-slate-700 border-slate-200';
  }
};
