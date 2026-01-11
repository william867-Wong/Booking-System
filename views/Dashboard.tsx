
import React from 'react';
import { Appointment, Customer, Service, Staff, AppointmentStatus } from '../types.ts';
import { formatCurrency, getStatusColor, generateWhatsAppLink } from '../utils/format.ts';
import { MessageCircle, Clock, Calendar as CalendarIcon, CheckCircle2, AlertCircle, RefreshCw, ExternalLink, ShieldCheck } from 'lucide-react';
import { DEFAULT_TEMPLATES, SPREADSHEET_URL } from '../constants.ts';

interface DashboardProps {
  appointments: Appointment[];
  customers: Customer[];
  services: Service[];
  staff: Staff[];
  isSyncing?: boolean;
  lastSynced?: string | null;
  onRefresh?: () => void;
  onUpdateStatus: (id: string, status: AppointmentStatus) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  appointments, 
  customers, 
  services, 
  staff, 
  isSyncing, 
  lastSynced, 
  onRefresh, 
  onUpdateStatus 
}) => {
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
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            Today's Overview
            {lastSynced && (
              <span className="flex items-center gap-1.5 text-[10px] bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-emerald-100 shadow-sm animate-in fade-in zoom-in">
                <ShieldCheck size={14} />
                Synced {lastSynced}
              </span>
            )}
          </h1>
          <p className="text-slate-500 mt-1 font-medium">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a 
            href={SPREADSHEET_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 bg-white text-slate-700 font-bold text-sm rounded-2xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm active:scale-95"
          >
            <ExternalLink size={18} className="text-emerald-600" />
            Live Google Sheet
          </a>
          <button 
            onClick={onRefresh}
            disabled={isSyncing}
            className={`flex items-center gap-2 px-5 py-3 bg-slate-900 text-white font-bold text-sm rounded-2xl transition-all shadow-lg active:scale-95 disabled:opacity-50 ${isSyncing ? 'shadow-rose-100 ring-4 ring-rose-50' : 'shadow-slate-200 hover:bg-slate-800'}`}
          >
            <RefreshCw size={18} className={isSyncing ? 'animate-spin' : ''} />
            {isSyncing ? 'Syncing...' : 'Sync Data'}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Appointments" value={stats.total} icon={<CalendarIcon className="text-rose-500" />} />
        <StatCard label="Confirmed" value={stats.confirmed} icon={<CheckCircle2 className="text-emerald-500" />} />
        <StatCard label="Pending" value={stats.pending} icon={<AlertCircle className="text-amber-500" />} />
        <StatCard label="Est. Revenue" value={formatCurrency(stats.revenue)} icon={<Clock className="text-blue-500" />} />
      </div>

      <section className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-100 overflow-hidden relative">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Today's Schedule</h2>
            <p className="text-slate-400 text-sm mt-1 font-medium">Real-time team orchestration</p>
          </div>
          <span className="bg-rose-50 text-rose-600 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-rose-100">
            {todayApps.length} Bookings
          </span>
        </div>

        {todayApps.length > 0 ? (
          <div className="space-y-1 relative">
            {/* Timeline Vertical Connector */}
            <div className="absolute left-[33px] top-6 bottom-6 w-0.5 bg-slate-100 hidden md:block"></div>
            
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
                <div key={app.id} className="group relative flex flex-col md:flex-row gap-6 p-6 rounded-[32px] hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100 animate-in fade-in slide-in-from-left-4 duration-500">
                  <div className="flex flex-row md:flex-col items-center justify-center md:justify-start min-w-[68px] z-10">
                    <span className="text-xl font-black text-slate-900 tracking-tighter bg-white px-2 rounded-lg">{app.time}</span>
                    <div className="w-2.5 h-2.5 bg-rose-500 rounded-full my-3 ring-[6px] ring-white hidden md:block"></div>
                  </div>
                  
                  <div className="flex-1 bg-white md:bg-transparent p-5 md:p-0 rounded-2xl border border-slate-100 md:border-0 shadow-sm md:shadow-none">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-black text-slate-900 group-hover:text-rose-600 transition-colors tracking-tight">
                          {customer?.name || 'Unknown'}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5">
                          <p className="text-sm font-bold text-slate-700">{service?.name}</p>
                          <span className="w-1.5 h-1.5 bg-slate-200 rounded-full hidden sm:block"></span>
                          <p className="text-sm text-slate-400 font-bold uppercase tracking-wider text-[10px]">with {therapist?.name}</p>
                        </div>
                      </div>
                      <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border self-start shadow-sm ${getStatusColor(app.status)}`}>
                        {app.status.replace('_', ' ')}
                      </span>
                    </div>
                    
                    <div className="flex gap-3">
                      {app.status === AppointmentStatus.PENDING && (
                        <button 
                          onClick={() => onUpdateStatus(app.id, AppointmentStatus.CONFIRMED)}
                          className="text-[11px] font-black uppercase tracking-widest px-6 py-2.5 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-50 active:scale-95"
                        >
                          Confirm
                        </button>
                      )}
                      <a 
                        href={waLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[11px] font-black uppercase tracking-widest px-6 py-2.5 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition-all flex items-center gap-2 active:scale-95 shadow-lg shadow-rose-100"
                      >
                        <MessageCircle size={14} strokeWidth={3} />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-28 space-y-5 bg-slate-50/50 rounded-[32px] border border-dashed border-slate-200">
            <div className="w-24 h-24 bg-white rounded-[40px] flex items-center justify-center mx-auto text-slate-200 border border-slate-100 shadow-sm">
              <CalendarIcon size={44} />
            </div>
            <div>
              <p className="text-slate-900 font-black text-lg">Your day is clear</p>
              <p className="text-slate-400 text-sm mt-1 font-medium">Sync with Google Sheets to load latest bookings.</p>
            </div>
            <button 
              onClick={onRefresh}
              className="px-8 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"
            >
              Refresh Data
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string | number; icon: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all group overflow-hidden relative">
    <div className="w-14 h-14 bg-slate-50 rounded-[22px] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white group-hover:shadow-lg transition-all duration-300">
      {icon}
    </div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <p className="text-3xl font-black text-slate-900 tracking-tighter">{value}</p>
    
    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-slate-50/50 rounded-full -z-10 group-hover:scale-150 transition-transform duration-700"></div>
  </div>
);

export default Dashboard;
