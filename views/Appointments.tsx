
import React, { useState, useMemo } from 'react';
import { Appointment, Customer, Service, Staff, AppointmentStatus } from '../types.ts';
import { getStatusColor, formatCurrency, normalizeTime } from '../utils/format.ts';
import { 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Scissors,
  Edit3,
  Trash2,
  LayoutGrid,
  List as ListIcon,
  Info,
  CalendarDays,
  Users
} from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal.tsx';

interface AppointmentsProps {
  appointments: Appointment[];
  customers: Customer[];
  services: Service[];
  staff: Staff[];
  onEdit: (app: Appointment) => void;
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, status: AppointmentStatus) => void;
}

const TIME_SLOTS = [
  "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", 
  "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"
];

const Appointments: React.FC<AppointmentsProps> = ({ 
  appointments, 
  customers, 
  services, 
  staff, 
  onEdit, 
  onDelete
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | 'all'>('all');
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'list'>('week');
  const [appointmentToDelete, setAppointmentToDelete] = useState<string | null>(null);
  
  // Date states
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const currentWeekStart = useMemo(() => {
    const d = new Date(currentDate);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  }, [currentDate]);

  const weekDates = useMemo(() => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(currentWeekStart);
      d.setDate(d.getDate() + i);
      dates.push(d);
    }
    return dates;
  }, [currentWeekStart]);

  const filteredAppointments = useMemo(() => {
    return appointments.filter(app => {
      const customer = customers.find(c => c.id === app.customerId);
      const matchesSearch = customer?.name.toLowerCase().includes(search.toLowerCase()) || 
                           customer?.phone.includes(search);
      const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [appointments, customers, search, statusFilter]);

  const navigate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (viewMode === 'day') {
      newDate.setDate(newDate.getDate() + (direction === 'next' ? 1 : -1));
    } else {
      newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    }
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const renderAppointmentCard = (app: Appointment, isCompact: boolean = false) => {
    const customer = customers.find(c => c.id === app.customerId);
    const service = services.find(s => s.id === app.serviceId);
    const stylist = staff.find(st => st.id === app.staffId);
    
    return (
      <div className="bg-white p-3 rounded-2xl shadow-md border border-slate-100 h-full group relative overflow-hidden transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-rose-100/40 z-20">
        <div className="flex justify-between items-start mb-1">
          <div className="flex items-center gap-1 text-[9px] font-black text-rose-500 uppercase tracking-tighter">
            <Clock size={10} /> {app.time}
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => onEdit(app)} className="p-0.5 text-slate-400 hover:text-rose-500">
              <Edit3 size={12} />
            </button>
            <button onClick={() => setAppointmentToDelete(app.id)} className="p-0.5 text-slate-400 hover:text-rose-500">
              <Trash2 size={12} />
            </button>
          </div>
        </div>
        <h4 className="font-bold text-slate-900 text-[11px] leading-tight mb-1 truncate">{customer?.name}</h4>
        <p className="text-[10px] font-bold text-slate-500 flex items-center gap-1 truncate">
          <Scissors size={10} className="text-rose-400 shrink-0" />
          {service?.name}
        </p>
        {!isCompact && (
          <p className="text-[10px] font-medium text-slate-400 flex items-center gap-1 mt-0.5 truncate">
            <User size={10} className="shrink-0" />
            {stylist?.name}
          </p>
        )}
        <div className="mt-2 pt-2 border-t border-slate-50 flex items-center">
          <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider border ${getStatusColor(app.status)}`}>
            {app.status === AppointmentStatus.REMINDER_SENT ? 'Sent' : app.status}
          </span>
        </div>
        <div className={`absolute top-0 right-0 w-1 h-full ${app.status === AppointmentStatus.CONFIRMED ? 'bg-emerald-400' : app.status === AppointmentStatus.PENDING ? 'bg-amber-400' : 'bg-slate-200'}`}></div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Schedule</h1>
          <p className="text-slate-500 font-medium mt-1">Manage team availability and bookings</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-white p-1 rounded-2xl border border-slate-200 shadow-sm flex items-center">
            <button 
              onClick={() => setViewMode('day')}
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-2 text-xs font-bold ${viewMode === 'day' ? 'bg-rose-500 text-white shadow-lg shadow-rose-100' : 'text-slate-400 hover:text-slate-600'}`}
              title="Daily View"
            >
              <CalendarDays size={18} />
              <span className="hidden sm:inline">Day</span>
            </button>
            <button 
              onClick={() => setViewMode('week')}
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-2 text-xs font-bold ${viewMode === 'week' ? 'bg-rose-500 text-white shadow-lg shadow-rose-100' : 'text-slate-400 hover:text-slate-600'}`}
              title="Weekly View"
            >
              <LayoutGrid size={18} />
              <span className="hidden sm:inline">Week</span>
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-2 text-xs font-bold ${viewMode === 'list' ? 'bg-rose-500 text-white shadow-lg shadow-rose-100' : 'text-slate-400 hover:text-slate-600'}`}
              title="List View"
            >
              <ListIcon size={18} />
              <span className="hidden sm:inline">List</span>
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Filter..."
              className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white w-40 shadow-sm text-sm font-medium"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select 
            className="px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white font-bold text-slate-600 shadow-sm text-sm"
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

      {viewMode !== 'list' && (
        <div className="flex items-center justify-between bg-white p-4 rounded-[32px] border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-black text-slate-900 ml-2">
              {viewMode === 'day' 
                ? currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
                : `${weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${weekDates[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
              }
            </h2>
            <button 
              onClick={goToToday}
              className="px-4 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-full text-xs font-black uppercase tracking-widest border border-slate-100 transition-all active:scale-95"
            >
              Today
            </button>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate('prev')} className="p-2 hover:bg-slate-50 rounded-xl border border-slate-200 text-slate-400 hover:text-rose-500 transition-all">
              <ChevronLeft size={24} />
            </button>
            <button onClick={() => navigate('next')} className="p-2 hover:bg-slate-50 rounded-xl border border-slate-200 text-slate-400 hover:text-rose-500 transition-all">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      )}

      {viewMode === 'day' && (
        <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex">
          {/* Time Sidebar */}
          <div className="w-16 border-r border-slate-100 bg-slate-50/50 flex flex-col pt-24">
            {TIME_SLOTS.map(time => (
              <div key={time} className="h-32 border-b border-slate-100 flex items-start justify-center pt-2">
                <span className="text-[10px] font-black text-slate-400">{time}</span>
              </div>
            ))}
          </div>

          {/* Staff Columns */}
          <div className="flex-1 grid overflow-x-auto scrollbar-hide" style={{ gridTemplateColumns: `repeat(${staff.length}, minmax(180px, 1fr))` }}>
            {staff.map((stylist) => {
              const dateStr = currentDate.toISOString().split('T')[0];

              return (
                <div key={stylist.id} className="border-r border-slate-100 last:border-0">
                  <div className="h-24 flex flex-col items-center justify-center border-b border-slate-100 bg-white sticky top-0 z-30 shadow-sm p-4">
                    <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center mb-1 font-black text-sm border border-rose-100 shadow-sm">
                      {stylist.name.charAt(0)}
                    </div>
                    <p className="text-xs font-black text-slate-900 truncate w-full text-center">{stylist.name}</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate w-full text-center">{stylist.specialty}</p>
                  </div>

                  <div className="relative">
                    {TIME_SLOTS.map(slotTime => {
                      const slotApp = filteredAppointments.find(app => {
                        return app.date === dateStr && 
                               normalizeTime(app.time) === normalizeTime(slotTime) && 
                               app.staffId === stylist.id;
                      });
                      
                      return (
                        <div key={slotTime} className="h-32 border-b border-slate-50 p-1.5 relative">
                          {slotApp && renderAppointmentCard(slotApp, true)}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {viewMode === 'week' && (
        <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex">
          {/* Time Sidebar */}
          <div className="w-16 border-r border-slate-100 bg-slate-50/50 flex flex-col pt-16">
            {TIME_SLOTS.map(time => (
              <div key={time} className="h-32 border-b border-slate-100 flex items-start justify-center pt-2">
                <span className="text-[10px] font-black text-slate-400">{time}</span>
              </div>
            ))}
          </div>

          {/* Days Columns */}
          <div className="flex-1 grid grid-cols-7 overflow-x-auto scrollbar-hide">
            {weekDates.map((date, idx) => {
              const dateStr = date.toISOString().split('T')[0];
              const isToday = date.toDateString() === new Date().toDateString();

              return (
                <div key={idx} className={`min-w-[140px] border-r border-slate-100 last:border-0 ${isToday ? 'bg-rose-50/10' : ''}`}>
                  <div className={`h-16 flex flex-col items-center justify-center border-b border-slate-100 sticky top-0 z-30 ${isToday ? 'bg-rose-500 text-white' : 'bg-white text-slate-900 shadow-sm'}`}>
                    <p className={`text-[10px] font-black uppercase tracking-widest ${isToday ? 'text-rose-100' : 'text-slate-400'}`}>
                      {date.toLocaleDateString('en-US', { weekday: 'short' })}
                    </p>
                    <p className="text-lg font-black">{date.getDate()}</p>
                  </div>

                  <div className="relative">
                    {TIME_SLOTS.map(slotTime => {
                      const slotApp = filteredAppointments.find(app => {
                        return app.date === dateStr && normalizeTime(app.time) === normalizeTime(slotTime);
                      });
                      
                      return (
                        <div key={slotTime} className="h-32 border-b border-slate-50 p-1 relative">
                          {slotApp && renderAppointmentCard(slotApp)}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {viewMode === 'list' && (
        <div className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-slate-100 overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Service & Stylist</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date & Time</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Price</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredAppointments.sort((a,b) => b.date.localeCompare(a.date)).map(app => {
                const customer = customers.find(c => c.id === app.customerId);
                const service = services.find(s => s.id === app.serviceId);
                const stylist = staff.find(st => st.id === app.staffId);

                return (
                  <tr key={app.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center font-black text-sm shadow-sm">
                          {customer?.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{customer?.name}</p>
                          <p className="text-xs text-slate-500 font-medium">{customer?.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="font-bold text-slate-700 flex items-center gap-2">
                        <Scissors size={14} className="text-rose-400" />
                        {service?.name}
                      </p>
                      <p className="text-xs text-slate-500 font-medium mt-1">with {stylist?.name}</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <p className="text-sm font-bold text-slate-700 flex items-center gap-2">
                          <CalendarIcon size={14} className="text-slate-400" />
                          {new Date(app.date).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-slate-500 font-medium mt-1">at {app.time}</p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${getStatusColor(app.status)}`}>
                        {app.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <p className="font-black text-slate-900">{formatCurrency(service?.price || 0)}</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => onEdit(app)}
                          className="p-2 hover:bg-white hover:shadow-md rounded-xl text-slate-400 hover:text-rose-500 transition-all"
                          title="Edit"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button 
                          onClick={() => setAppointmentToDelete(app.id)}
                          className="p-2 hover:bg-rose-50 hover:shadow-md rounded-xl text-slate-400 hover:text-rose-500 transition-all"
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
          {filteredAppointments.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">No matches found</p>
            </div>
          )}
        </div>
      )}

      <ConfirmModal
        isOpen={!!appointmentToDelete}
        title="Delete Appointment"
        message="Are you sure you want to remove this appointment? This action cannot be undone."
        onConfirm={() => {
          if (appointmentToDelete) {
            onDelete(appointmentToDelete);
            setAppointmentToDelete(null);
          }
        }}
        onCancel={() => setAppointmentToDelete(null)}
      />
    </div>
  );
};

export default Appointments;
