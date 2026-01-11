
import React, { useState } from 'react';
import { Appointment, Customer, Service, Staff, AppointmentStatus } from '../types.ts';
import { getStatusColor, formatCurrency } from '../utils/format.ts';
import { Search, Filter, MoreVertical, Edit3, Trash2, Calendar, User } from 'lucide-react';

interface AppointmentsProps {
  appointments: Appointment[];
  customers: Customer[];
  services: Service[];
  staff: Staff[];
  onEdit: (app: Appointment) => void;
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, status: AppointmentStatus) => void;
}

const Appointments: React.FC<AppointmentsProps> = ({ 
  appointments, 
  customers, 
  services, 
  staff, 
  onEdit, 
  onDelete,
  onUpdateStatus
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | 'all'>('all');

  const filtered = appointments
    .filter(app => {
      const customer = customers.find(c => c.id === app.customerId);
      const matchesSearch = customer?.name.toLowerCase().includes(search.toLowerCase()) || 
                           customer?.phone.includes(search);
      const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time));

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold text-slate-900">Appointments</h1>
        <div className="flex gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search customers..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select 
            className="px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white font-medium text-slate-600"
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as any)}
          >
            <option value="all">All Status</option>
            {Object.values(AppointmentStatus).map(s => (
              <option key={s} value={s}>{s.replace('_', ' ')}</option>
            ))}
          </select>
        </div>
      </header>

      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 overflow-x-auto">
        <table className="w-full text-left min-w-[700px]">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Service & Stylist</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date & Time</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Price</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(app => {
              const customer = customers.find(c => c.id === app.customerId);
              const service = services.find(s => s.id === app.serviceId);
              const stylist = staff.find(st => st.id === app.staffId);

              return (
                <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center font-bold text-sm">
                        {customer?.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{customer?.name}</p>
                        <p className="text-xs text-slate-500">{customer?.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-semibold text-slate-700">{service?.name}</p>
                    <p className="text-xs text-slate-500">{stylist?.name}</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <p className="text-sm font-bold text-slate-700 flex items-center gap-1">
                        <Calendar size={14} className="text-slate-400" />
                        {new Date(app.date).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">at {app.time}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusColor(app.status)}`}>
                      {app.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-bold text-slate-900">{formatCurrency(service?.price || 0)}</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => onEdit(app)}
                        className="p-2 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors"
                        title="Edit"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button 
                        onClick={() => {
                          if (confirm('Delete this appointment?')) onDelete(app.id);
                        }}
                        className="p-2 hover:bg-rose-100 rounded-lg text-rose-500 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-20 bg-slate-50/50">
            <p className="text-slate-400 font-medium">No appointments found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;
