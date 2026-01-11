
import React from 'react';
import { Service, Staff, MessageTemplate } from '../types';
import { Settings as SettingsIcon, Scissors, Users, MessageSquare, Info, Plus } from 'lucide-react';
import { SALON_INFO, INITIAL_SERVICES, INITIAL_STAFF } from '../constants';

interface SettingsProps {
  services: Service[];
  staff: Staff[];
  templates: MessageTemplate[];
}

const SettingsView: React.FC<SettingsProps> = ({ services, staff, templates }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your salon profile and configurations.</p>
      </header>

      {/* Salon Info */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-6 text-rose-600">
          <Info size={20} />
          <h2 className="text-xl font-bold text-slate-800">Salon Profile</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Business Name</label>
            <p className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">{SALON_INFO.name}</p>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contact Phone</label>
            <p className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">{SALON_INFO.phone}</p>
          </div>
          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Address</label>
            <p className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">{SALON_INFO.address}</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Services List */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-rose-600">
              <Scissors size={20} />
              <h2 className="text-xl font-bold text-slate-800">Services Catalog</h2>
            </div>
            <button className="p-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition-colors">
              <Plus size={18} />
            </button>
          </div>
          <div className="space-y-3">
            {services.map(s => (
              <div key={s.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer">
                <div>
                  <p className="font-bold text-slate-800">{s.name}</p>
                  <p className="text-xs text-slate-500">{s.duration} mins</p>
                </div>
                <p className="font-black text-rose-600">${s.price}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Staff List */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-rose-600">
              <Users size={20} />
              <h2 className="text-xl font-bold text-slate-800">Team Members</h2>
            </div>
            <button className="p-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition-colors">
              <Plus size={18} />
            </button>
          </div>
          <div className="space-y-3">
            {staff.map(st => (
              <div key={st.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer">
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">
                  {st.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-800">{st.name}</p>
                  <p className="text-xs text-slate-500">{st.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Message Templates */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-6 text-emerald-600">
          <MessageSquare size={20} />
          <h2 className="text-xl font-bold text-slate-800">WhatsApp Templates</h2>
        </div>
        <div className="space-y-6">
          {templates.map(t => (
            <div key={t.id} className="p-5 border border-slate-100 bg-slate-50/50 rounded-3xl">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-slate-800">{t.name}</h3>
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-slate-900 text-white rounded-md">
                  {t.type}
                </span>
              </div>
              <pre className="text-sm text-slate-600 font-sans whitespace-pre-wrap leading-relaxed bg-white p-4 rounded-2xl border border-slate-100">
                {t.content}
              </pre>
              <div className="flex gap-2 mt-4">
                <button className="text-xs font-bold text-slate-400 hover:text-rose-500 transition-colors">Edit Template</button>
                <button className="text-xs font-bold text-slate-400 hover:text-emerald-500 transition-colors">Restore Default</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SettingsView;
