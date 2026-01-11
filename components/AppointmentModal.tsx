
import React, { useState, useEffect } from 'react';
import { X, UserPlus, MessageCircle, ArrowRight } from 'lucide-react';
import { Appointment, Customer, Service, Staff, MessageTemplate, AppointmentStatus } from '../types.ts';
import { generateWhatsAppLink } from '../utils/format.ts';
import { SALON_INFO } from '../constants.ts';

interface AppointmentModalProps {
  appointment?: Appointment;
  onClose: () => void;
  onSave: (app: Appointment) => void;
  customers: Customer[];
  onAddCustomer: (cust: Customer) => void;
  services: Service[];
  staff: Staff[];
  templates: MessageTemplate[];
}

const TIME_SLOTS = [
  "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", 
  "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"
];

const AppointmentModal: React.FC<AppointmentModalProps> = ({
  appointment,
  onClose,
  onSave,
  customers,
  onAddCustomer,
  services,
  staff,
  templates
}) => {
  const [formData, setFormData] = useState<Partial<Appointment>>(
    appointment || {
      status: AppointmentStatus.PENDING,
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
      customerId: '',
      serviceId: services[0]?.id || '',
      staffId: staff[0]?.id || ''
    }
  );

  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '' });
  const [isAddingCustomer, setIsAddingCustomer] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.customerId && formData.serviceId && formData.staffId && formData.date && formData.time) {
      const finalApp: Appointment = {
        id: appointment?.id || Math.random().toString(36).substr(2, 9),
        customerId: formData.customerId,
        serviceId: formData.serviceId,
        staffId: formData.staffId,
        date: formData.date,
        time: formData.time,
        status: formData.status as AppointmentStatus,
        notes: formData.notes
      };
      onSave(finalApp);
    }
  };

  const handleCreateCustomer = () => {
    if (newCustomer.name && newCustomer.phone) {
      const cust: Customer = {
        id: Math.random().toString(36).substr(2, 9),
        name: newCustomer.name,
        phone: newCustomer.phone
      };
      onAddCustomer(cust);
      setFormData({ ...formData, customerId: cust.id });
      setIsAddingCustomer(false);
      setNewCustomer({ name: '', phone: '' });
    }
  };

  const selectedCustomer = customers.find(c => c.id === formData.customerId);
  const selectedService = services.find(s => s.id === formData.serviceId);
  const selectedStaff = staff.find(st => st.id === formData.staffId);

  const waLink = selectedCustomer && selectedService && selectedStaff && formData.date && formData.time
    ? generateWhatsAppLink(
        selectedCustomer.phone,
        templates.find(t => t.type === 'confirmation')?.content || '',
        {
          customer: selectedCustomer,
          service: selectedService,
          staff: selectedStaff,
          appointment: formData as Appointment
        }
      )
    : '#';

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-rose-50/30">
          <h2 className="text-xl font-bold text-slate-800">
            {appointment ? 'Edit Appointment' : 'New Appointment'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-slate-600">Customer</label>
              <button 
                type="button" 
                onClick={() => setIsAddingCustomer(!isAddingCustomer)}
                className="text-xs font-medium text-rose-500 flex items-center gap-1"
              >
                <UserPlus size={14} />
                {isAddingCustomer ? 'Select Existing' : 'Add New'}
              </button>
            </div>
            
            {isAddingCustomer ? (
              <div className="p-4 bg-rose-50 rounded-xl space-y-3">
                <input 
                  type="text" 
                  placeholder="Full Name"
                  className="w-full px-4 py-2 rounded-lg border border-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
                  value={newCustomer.name}
                  onChange={e => setNewCustomer({ ...newCustomer, name: e.target.value })}
                />
                <input 
                  type="tel" 
                  placeholder="Phone Number (WhatsApp)"
                  className="w-full px-4 py-2 rounded-lg border border-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
                  value={newCustomer.phone}
                  onChange={e => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                />
                <button 
                  type="button" 
                  onClick={handleCreateCustomer}
                  className="w-full bg-rose-500 text-white py-2 rounded-lg font-medium"
                >
                  Create & Select
                </button>
              </div>
            ) : (
              <select 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 appearance-none bg-white"
                value={formData.customerId}
                onChange={e => setFormData({ ...formData, customerId: e.target.value })}
                required
              >
                <option value="">Select a customer...</option>
                {customers.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>
                ))}
              </select>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-600">Service</label>
              <select 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
                value={formData.serviceId}
                onChange={e => setFormData({ ...formData, serviceId: e.target.value })}
                required
              >
                {services.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-600">Stylist</label>
              <select 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
                value={formData.staffId}
                onChange={e => setFormData({ ...formData, staffId: e.target.value })}
                required
              >
                {staff.map(st => (
                  <option key={st.id} value={st.id}>{st.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-600">Date</label>
              <input 
                type="date" 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
                value={formData.date}
                onChange={e => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-600">Time Slot</label>
              <select 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
                value={formData.time}
                onChange={e => setFormData({ ...formData, time: e.target.value })}
                required
              >
                {TIME_SLOTS.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-600">Status</label>
            <div className="flex gap-2 flex-wrap">
              {Object.values(AppointmentStatus).map(status => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFormData({ ...formData, status })}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize border transition-all ${
                    formData.status === status 
                      ? 'bg-slate-800 text-white border-slate-800 shadow-md' 
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {status.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-600">Notes (Optional)</label>
            <textarea 
              className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
              rows={2}
              value={formData.notes || ''}
              onChange={e => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any special requests..."
            />
          </div>

          <div className="flex flex-col gap-3 pt-4">
            {selectedCustomer && (
              <a 
                href={waLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-emerald-100"
              >
                <MessageCircle size={20} />
                Send Confirmation WhatsApp
              </a>
            )}
            
            <button 
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-slate-200"
            >
              {appointment ? 'Update Appointment' : 'Save Appointment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentModal;
