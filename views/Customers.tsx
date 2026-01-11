
import React, { useState } from 'react';
import { Customer, Appointment } from '../types';
// Add Users to the imported icons from lucide-react
import { Search, Phone, Mail, History, Calendar, Users } from 'lucide-react';

interface CustomersProps {
  customers: Customer[];
  appointments: Appointment[];
}

const Customers: React.FC<CustomersProps> = ({ customers, appointments }) => {
  const [search, setSearch] = useState('');

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search)
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold text-slate-900">Customers</h1>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or phone..."
            className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white shadow-sm"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(cust => {
          const custApps = appointments.filter(a => a.customerId === cust.id);
          const lastApp = custApps.sort((a, b) => b.date.localeCompare(a.date))[0];

          return (
            <div key={cust.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-rose-400 to-rose-600 text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg shadow-rose-100">
                    {cust.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{cust.name}</h3>
                    <p className="text-slate-500 flex items-center gap-1 text-sm">
                      <Phone size={12} />
                      {cust.phone}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-50 p-3 rounded-2xl text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Total Visits</p>
                  <p className="text-xl font-black text-slate-900">{custApps.length}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Status</p>
                  <p className="text-sm font-bold text-emerald-600">Active</p>
                </div>
              </div>

              {lastApp ? (
                <div className="pt-4 border-t border-slate-50">
                  <p className="text-xs font-semibold text-slate-400 flex items-center gap-1 mb-1">
                    <History size={12} />
                    Last Visit
                  </p>
                  <p className="text-sm font-bold text-slate-700">
                    {new Date(lastApp.date).toLocaleDateString()} at {lastApp.time}
                  </p>
                </div>
              ) : (
                <div className="pt-4 border-t border-slate-50">
                  <p className="text-xs text-slate-400 italic">No previous visits recorded.</p>
                </div>
              )}
              
              <button className="w-full mt-4 py-2 text-rose-500 font-bold text-xs uppercase tracking-widest hover:bg-rose-50 rounded-xl transition-colors">
                View Detailed History
              </button>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300 mb-4">
            <Users size={40} />
          </div>
          <h3 className="text-xl font-bold text-slate-400">No customers found</h3>
          <p className="text-slate-400 mt-2">Try searching for a different name or add a new customer.</p>
        </div>
      )}
    </div>
  );
};

export default Customers;
