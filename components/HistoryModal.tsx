
import React from 'react';
import { X, Clock, Calendar, CheckCircle2, AlertCircle, Scissors, User } from 'lucide-react';
import { AppointmentStatus } from '../types.ts';
import { getStatusColor, formatCurrency } from '../utils/format.ts';

interface HistoryRecord {
  date: string;
  time: string;
  serviceName: string;
  staffName: string;
  status: string;
  price: number;
}

interface HistoryModalProps {
  customerName: string;
  isOpen: boolean;
  onClose: () => void;
  isLoading: boolean;
  history: HistoryRecord[];
}

const HistoryModal: React.FC<HistoryModalProps> = ({
  customerName,
  isOpen,
  onClose,
  isLoading,
  history
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-[40px] w-full max-w-4xl max-h-[85vh] overflow-hidden shadow-2xl flex flex-col animate-in zoom-in duration-300">
        <header className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <p className="text-[10px] font-black text-rose-500 uppercase tracking-[0.3em] mb-1">Customer Insights</p>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              History for <span className="text-rose-600">{customerName}</span>
            </h2>
          </div>
          <button 
            onClick={onClose} 
            className="p-3 hover:bg-white hover:shadow-md rounded-2xl transition-all text-slate-400 hover:text-rose-500"
          >
            <X size={24} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-32 space-y-4">
              <div className="w-12 h-12 border-4 border-rose-500/20 border-t-rose-500 rounded-full animate-spin"></div>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Fetching records from Google Sheets...</p>
            </div>
          ) : history.length > 0 ? (
            <div className="overflow-x-auto rounded-3xl border border-slate-100">
              <table className="w-full text-left">
                <thead className="bg-slate-50/80 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Appointment</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Service & Staff</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Investment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {history.map((record, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white shadow-sm border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-rose-500 transition-colors">
                            <Calendar size={18} />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{new Date(record.date).toLocaleDateString()}</p>
                            <p className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                              <Clock size={12} /> {record.time}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex flex-col">
                          <p className="font-bold text-slate-800 flex items-center gap-2">
                            <Scissors size={14} className="text-rose-400" />
                            {record.serviceName}
                          </p>
                          <p className="text-xs text-slate-500 flex items-center gap-1 font-medium mt-0.5">
                            <User size={12} /> {record.staffName}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${getStatusColor(record.status)}`}>
                          {record.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <p className="font-black text-slate-900">{formatCurrency(record.price)}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-32 bg-slate-50 rounded-[40px] border border-dashed border-slate-200">
              <div className="w-20 h-20 bg-white rounded-[32px] shadow-sm flex items-center justify-center mx-auto text-slate-300 mb-4 border border-slate-100">
                <AlertCircle size={40} />
              </div>
              <h3 className="text-xl font-black text-slate-900">No History Found</h3>
              <p className="text-slate-400 mt-1 max-w-xs mx-auto">This customer doesn't have any past appointments recorded in the master sheet.</p>
            </div>
          )}
        </div>

        <footer className="p-8 border-t border-slate-50 bg-white flex justify-end">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            Close Insights
          </button>
        </footer>
      </div>
    </div>
  );
};

export default HistoryModal;
