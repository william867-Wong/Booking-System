
import React, { useState } from 'react';
import { Customer, Appointment } from '../types.ts';
import { Search, Phone, History, Users } from 'lucide-react';
import { WEBHOOK_URL } from '../constants.ts';
import HistoryModal from '../components/HistoryModal.tsx';

interface CustomersProps {
  customers: Customer[];
  appointments: Appointment[];
}

const Customers: React.FC<CustomersProps> = ({ customers, appointments }) => {
  const [search, setSearch] = useState('');
  const [selectedHistoryCustomer, setSelectedHistoryCustomer] = useState<Customer | null>(null);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [historyData, setHistoryData] = useState<any[]>([]);

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search)
  );

  const handleViewHistory = async (customer: Customer) => {
    setSelectedHistoryCustomer(customer);
    setIsHistoryLoading(true);
    setHistoryData([]);

    try {
      // Fetching specifically by customerName as requested
      const response = await fetch(`${WEBHOOK_URL}?action=get_customer_history&customerName=${encodeURIComponent(customer.name)}`);
      
      if (response.ok) {
        const data = await response.json();
        if (data && Array.isArray(data.history)) {
          setHistoryData(data.history);
        } else {
          // Fallback: local filtering if server has no data or specific action is not yet implemented on backend
          const localHistory = appointments
            .filter(a => a.customerId === customer.id)
            .map(a => ({
              date: a.date,
              time: a.time,
              serviceName: 'Consulting History...',
              staffName: 'Staff Member',
              status: a.status,
              price: 0
            }));
          setHistoryData(localHistory);
        }
      } else {
        throw new Error('Failed to fetch from sheet');
      }
    } catch (error) {
      console.error('History fetch failed:', error);
      // Fallback local logic if server error
      const localHistory = appointments
        .filter(a => a.customerId === customer.id)
        .map(a => ({
          date: a.date,
          time: a.time,
          serviceName: 'No sheet data',
          staffName: 'Checking...',
          status: a.status,
          price: 0
        }));
      setHistoryData(localHistory);
    } finally {
      setIsHistoryLoading(false);
    }
  };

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
            <div key={cust.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-rose-100/30 transition-all group overflow-hidden">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-rose-400 to-rose-600 text-white rounded-[20px] flex items-center justify-center font-black text-xl shadow-lg shadow-rose-100 group-hover:scale-110 transition-transform">
                    {cust.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{cust.name}</h3>
                    <p className="text-slate-500 flex items-center gap-1 text-sm font-medium">
                      <Phone size={12} />
                      {cust.phone}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-50 p-3 rounded-2xl text-center border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Visits</p>
                  <p className="text-xl font-black text-slate-900">{custApps.length}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl text-center border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                  <p className="text-sm font-black text-emerald-600">Active</p>
                </div>
              </div>

              {lastApp ? (
                <div className="pt-4 border-t border-slate-50">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-1 mb-1">
                    <History size={12} />
                    Latest Interaction
                  </p>
                  <p className="text-sm font-bold text-slate-700">
                    {new Date(lastApp.date).toLocaleDateString()} · {lastApp.time}
                  </p>
                </div>
              ) : (
                <div className="pt-4 border-t border-slate-50">
                  <p className="text-xs text-slate-400 italic font-medium">No previous visits recorded.</p>
                </div>
              )}
              
              <button 
                onClick={() => handleViewHistory(cust)}
                className="w-full mt-6 py-3 bg-rose-50 text-rose-600 font-black text-[10px] uppercase tracking-[0.3em] hover:bg-rose-500 hover:text-white rounded-2xl transition-all active:scale-95 border border-rose-100"
              >
                View Detailed History
              </button>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-32 bg-white rounded-[40px] border border-dashed border-slate-200">
          <div className="w-24 h-24 bg-slate-50 rounded-[32px] flex items-center justify-center mx-auto text-slate-300 mb-6 border border-slate-100">
            <Users size={48} />
          </div>
          <h3 className="text-2xl font-black text-slate-900">No Customers Found</h3>
          <p className="text-slate-400 mt-2 font-medium">Try refining your search or add a new client to the system.</p>
        </div>
      )}

      {selectedHistoryCustomer && (
        <HistoryModal 
          isOpen={!!selectedHistoryCustomer}
          onClose={() => setSelectedHistoryCustomer(null)}
          customerName={selectedHistoryCustomer.name}
          isLoading={isHistoryLoading}
          history={historyData}
        />
      )}
    </div>
  );
};

export default Customers;
