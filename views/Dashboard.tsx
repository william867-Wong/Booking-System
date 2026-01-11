
import React from 'react';
import { Appointment, Customer, Service, Staff, AppointmentStatus } from '../types';
import { formatCurrency, getStatusColor, generateWhatsAppLink } from '../utils/format';
import { MessageCircle, Clock, Calendar as CalendarIcon, CheckCircle2, AlertCircle } from 'lucide-react';
import { DEFAULT_TEMPLATES } from '../constants';

interface DashboardProps {
  appointments: Appointment[];
  customers: Customer[];
  services: Service[];
  staff: Staff[];
  onUpdateStatus: (id: string, status: AppointmentStatus) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ appointments, customers, services, staff, onUpdateStatus }) => {
  const today = new Date().toISOString().split('T')[0];
  const todayApps = appointments
    .filter(app => app.date === today)
    .sort((a, b) => a.time.localeCompare(b.time));

  const stats = {
    total: todayApps.length,
    confirmed: todayApps.filter(a => a.status === AppointmentStatus.CONFIRMED).length,
    pending: todayApps.filter(a => a.status === AppointmentStatus.PENDING).length,
    revenue: todayApps
      .filter(a => a.status !== AppointmentStatus.CANCELLED)
      .reduce((acc, app) => acc + (services.find(s => s.id === app.serviceId)?.price || 0), 0)
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Today's Overview</h1>
          <p className="text-slate-500 mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Appointments" value={stats.total} icon={<CalendarIcon className="text-rose-500" />} />
        <StatCard label="Confirmed" value={stats.confirmed} icon={<CheckCircle2 className="text-emerald-500" />} />
        <StatCard label="Pending" value={stats.pending} icon={<AlertCircle className="text-amber-500" />} />
        <StatCard label="Est. Revenue" value={formatCurrency(stats.revenue)} icon={<Clock className="text-blue-500" />} />
      </div>

      {/* Today's Timeline */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800">Today's Schedule</h2>
          <span className="bg-rose-100 text-rose-600 text-xs font-bold px-3 py-1 rounded-full">{todayApps.length} Bookings</span>
        </div>

        {todayApps.length > 0 ? (
          <div className="space-y-4">
            {todayApps.map(app => {
              const customer = customers.find(c => c.id === app.customerId);
              const service = services.find(s => s.id === app.serviceId);
              const therapist = staff.find(st => st.id === app.staffId);
              const waLink = customer && service && therapist ? generateWhatsAppLink(
                customer.phone,
                DEFAULT_TEMPLATES[0].content,
                { customer, service, staff: therapist, appointment: app }
              ) : '#';

              return (
                <div key={app.id} className="group relative flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100">
                  <div className="flex flex-col items-center justify-start py-1">
                    <span className="text-sm font-bold text-slate-900">{app.time}</span>
                    <div className="w-px h-full bg-slate-200 my-2"></div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="font-bold text-slate-900">{customer?.name || 'Unknown'}</h3>
                        <p className="text-sm text-slate-500 flex items-center gap-1">
                          <span className="font-medium text-rose-500">{service?.name}</span>
                          <span className="text-slate-300">•</span>
                          <span>{therapist?.name}</span>
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </div>
                    
                    <div className="flex gap-2 mt-3">
                      {app.status === AppointmentStatus.PENDING && (
                        <button 
                          onClick={() => onUpdateStatus(app.id, AppointmentStatus.CONFIRMED)}
                          className="text-[11px] font-bold px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                        >
                          Confirm
                        </button>
                      )}
                      <a 
                        href={waLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[11px] font-bold px-3 py-1.5 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-colors flex items-center gap-1"
                      >
                        <MessageCircle size={12} />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 space-y-3">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
              <CalendarIcon size={32} />
            </div>
            <p className="text-slate-400 font-medium">No appointments scheduled for today.</p>
          </div>
        )}
      </section>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string | number; icon: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center mb-4">
      {icon}
    </div>
    <p className="text-sm font-semibold text-slate-500">{label}</p>
    <p className="text-2xl font-black text-slate-900 tracking-tight">{value}</p>
  </div>
);

export default Dashboard;
