
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Calendar, 
  Users, 
  Settings, 
  LayoutDashboard, 
  Plus, 
  Scissors
} from 'lucide-react';
import { 
  View, 
  Appointment, 
  Customer, 
  Service, 
  Staff, 
  MessageTemplate, 
  AppointmentStatus 
} from './types.ts';
import { 
  INITIAL_SERVICES, 
  INITIAL_STAFF, 
  DEFAULT_TEMPLATES,
  INITIAL_CUSTOMERS,
  WEBHOOK_URL
} from './constants.ts';
import { normalizeTime } from './utils/format.ts';
import Dashboard from './views/Dashboard.tsx';
import Appointments from './views/Appointments.tsx';
import Customers from './views/Customers.tsx';
import SettingsView from './views/Settings.tsx';
import LandingPage from './views/LandingPage.tsx';
import AppointmentModal from './components/AppointmentModal.tsx';

const App: React.FC = () => {
  const [showApp, setShowApp] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [services] = useState<Service[]>(INITIAL_SERVICES);
  const [staff] = useState<Staff[]>(INITIAL_STAFF);
  const [templates] = useState<MessageTemplate[]>(DEFAULT_TEMPLATES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | undefined>();
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSynced, setLastSynced] = useState<string | null>(null);

  useEffect(() => {
    const savedApps = localStorage.getItem('glambook_appointments');
    const savedCusts = localStorage.getItem('glambook_customers');
    if (savedApps) setAppointments(JSON.parse(savedApps));
    if (savedCusts) setCustomers(JSON.parse(savedCusts));
    
    const hasEntered = sessionStorage.getItem('glambook_entered');
    if (hasEntered === 'true') {
      setShowApp(true);
      fetchFromGoogleSheets();
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('glambook_appointments', JSON.stringify(appointments));
    localStorage.setItem('glambook_customers', JSON.stringify(customers));
  }, [appointments, customers]);

  const fetchFromGoogleSheets = useCallback(async () => {
    setIsSyncing(true);
    try {
      const response = await fetch(`${WEBHOOK_URL}?action=get_appointments`);
      if (response.ok) {
        const data = await response.json();
        if (data && Array.isArray(data.appointments)) {
          const currentCustomers = [...customers];
          
          const mappedAppointments: Appointment[] = data.appointments.map((sheetItem: any) => {
            // Fuzzy Column Mapping
            const name = (
              sheetItem.customerName || 
              sheetItem.Customer || 
              sheetItem.Name || 
              sheetItem['Customer Name'] || 
              'Unknown'
            ).toString().trim();
            
            // 1. Find or create customer
            let customer = currentCustomers.find(c => 
              c.name.toLowerCase() === name.toLowerCase()
            );
            
            if (!customer && name !== 'Unknown') {
              customer = {
                id: `c_${Math.random().toString(36).substr(2, 5)}`,
                name: name,
                phone: sheetItem.customerPhone || sheetItem.Phone || sheetItem['Phone Number'] || '+60122352488'
              };
              currentCustomers.push(customer);
            }

            // Normalize Date - prevent timezone offset issues
            let dateStr = new Date().toISOString().split('T')[0];
            const rawDate = sheetItem.date || sheetItem.Date || sheetItem.AppointmentDate;
            if (rawDate) {
              const d = new Date(rawDate);
              if (!isNaN(d.getTime())) {
                const year = d.getFullYear();
                const month = (d.getMonth() + 1).toString().padStart(2, '0');
                const day = d.getDate().toString().padStart(2, '0');
                dateStr = `${year}-${month}-${day}`;
              }
            }

            // Normalize Time
            const rawTime = sheetItem.time || sheetItem.Time || sheetItem.Slot || '10:00';
            const normalizedTime = normalizeTime(rawTime);

            // 2. Find service
            const serviceName = (sheetItem.serviceName || sheetItem.Service || sheetItem.Treatment || '').toString().toLowerCase().trim();
            const service = services.find(s => 
              s.name.toLowerCase() === serviceName
            ) || services[0];

            // 3. Find staff
            const staffName = (sheetItem.staffName || sheetItem.Staff || sheetItem.Stylist || sheetItem.Therapist || '').toString().toLowerCase().trim();
            const stylist = staff.find(st => 
              st.name.toLowerCase() === staffName
            ) || staff[0];

            return {
              id: sheetItem.id || `app_${Math.random().toString(36).substr(2, 9)}`,
              customerId: customer?.id || 'unknown',
              serviceId: service.id,
              staffId: stylist.id,
              date: dateStr,
              time: normalizedTime,
              status: (sheetItem.status as AppointmentStatus) || AppointmentStatus.PENDING,
              notes: sheetItem.notes || ''
            };
          });

          setCustomers(currentCustomers);
          setAppointments(mappedAppointments);
          setLastSynced(new Date().toLocaleTimeString());
        }
      }
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setIsSyncing(false);
    }
  }, [customers, services, staff]);

  const handleEnterApp = () => {
    setShowApp(true);
    sessionStorage.setItem('glambook_entered', 'true');
    fetchFromGoogleSheets();
  };

  const handleLogoClick = () => {
    setShowApp(false);
    sessionStorage.removeItem('glambook_entered');
    // Also reset active view for next entry
    setActiveView('dashboard');
  };

  const syncToGoogleSheets = useCallback(async (app: Appointment, operation: 'create' | 'update' | 'delete' = 'update') => {
    const customer = customers.find(c => c.id === app.customerId);
    const service = services.find(s => s.id === app.serviceId);
    const stylist = staff.find(st => st.id === app.staffId);

    const payload = {
      action: 'sync_appointment',
      operation,
      id: app.id,
      customerName: customer?.name || 'Unknown',
      customerPhone: customer?.phone || 'Unknown',
      serviceName: service?.name || 'Unknown',
      staffName: stylist?.name || 'Unknown',
      date: app.date,
      time: app.time,
      status: app.status,
      notes: app.notes || '',
      price: service?.price || 0,
      timestamp: new Date().toISOString()
    };

    try {
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      setLastSynced(new Date().toLocaleTimeString());
    } catch (error) {
      console.error('Post-sync failed:', error);
    }
  }, [customers, services, staff]);

  const handleAddAppointment = (newApp: Appointment) => {
    setAppointments(prev => [...prev, newApp]);
    setIsModalOpen(false);
    syncToGoogleSheets(newApp, 'create');
  };

  const handleUpdateAppointment = (updatedApp: Appointment) => {
    setAppointments(prev => prev.map(app => app.id === updatedApp.id ? updatedApp : app));
    setSelectedAppointment(undefined);
    setIsModalOpen(false);
    syncToGoogleSheets(updatedApp, 'update');
  };

  const handleDeleteAppointment = (id: string) => {
    const appToDelete = appointments.find(a => a.id === id);
    if (appToDelete) {
      syncToGoogleSheets({ ...appToDelete, status: AppointmentStatus.CANCELLED }, 'delete');
    }
    setAppointments(prev => prev.filter(app => app.id !== id));
  };

  const handleAddCustomer = (newCust: Customer) => {
    setCustomers(prev => [...prev, newCust]);
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard 
            appointments={appointments} 
            customers={customers} 
            services={services} 
            staff={staff}
            isSyncing={isSyncing}
            lastSynced={lastSynced}
            onRefresh={fetchFromGoogleSheets}
            onUpdateStatus={(id, status) => {
              const app = appointments.find(a => a.id === id);
              if (app) handleUpdateAppointment({...app, status});
            }}
          />
        );
      case 'appointments':
        return (
          <Appointments 
            appointments={appointments} 
            customers={customers} 
            services={services} 
            staff={staff} 
            onEdit={(app) => {
              setSelectedAppointment(app);
              setIsModalOpen(true);
            }}
            onDelete={handleDeleteAppointment}
            onUpdateStatus={(id, status) => {
              const app = appointments.find(a => a.id === id);
              if (app) handleUpdateAppointment({...app, status});
            }}
          />
        );
      case 'customers':
        return <Customers customers={customers} appointments={appointments} />;
      case 'settings':
        return <SettingsView services={services} staff={staff} templates={templates} />;
      default:
        return <Dashboard appointments={appointments} customers={customers} services={services} staff={staff} onUpdateStatus={() => {}} />;
    }
  };

  if (!showApp) {
    return <LandingPage onEnter={handleEnterApp} />;
  }

  return (
    <div className="min-h-screen pb-20 md:pb-0 md:pl-64 bg-slate-50/50">
      <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-slate-200 z-30 shadow-sm">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8 cursor-pointer group" onClick={handleLogoClick}>
            <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-rose-100 group-hover:scale-110 transition-transform">
              <Scissors size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-rose-600 group-hover:text-rose-700 transition-colors">GlamBook</h1>
          </div>
          
          <nav className="space-y-1">
            <NavItem active={activeView === 'dashboard'} icon={<LayoutDashboard size={20} />} label="Dashboard" onClick={() => setActiveView('dashboard')} />
            <NavItem active={activeView === 'appointments'} icon={<Calendar size={20} />} label="Appointments" onClick={() => setActiveView('appointments')} />
            <NavItem active={activeView === 'customers'} icon={<Users size={20} />} label="Customers" onClick={() => setActiveView('customers')} />
            <NavItem active={activeView === 'settings'} icon={<Settings size={20} />} label="Settings" onClick={() => setActiveView('settings')} />
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-slate-100">
          <button 
            onClick={() => { setSelectedAppointment(undefined); setIsModalOpen(true); }}
            className="w-full flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-bold py-3.5 px-4 rounded-2xl transition-all shadow-lg shadow-rose-200 active:scale-95"
          >
            <Plus size={20} />
            New Appointment
          </button>
        </div>
      </aside>

      <main className="p-4 md:p-8 max-w-6xl mx-auto">
        {renderView()}
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-40 shadow-sm">
        <MobileNavItem active={activeView === 'dashboard'} icon={<LayoutDashboard size={24} />} onClick={() => setActiveView('dashboard')} />
        <MobileNavItem active={activeView === 'appointments'} icon={<Calendar size={24} />} onClick={() => setActiveView('appointments')} />
        <button onClick={() => { setSelectedAppointment(undefined); setIsModalOpen(true); }} className="bg-rose-500 text-white rounded-full p-3 -mt-8 shadow-lg shadow-rose-200 border-4 border-slate-50"><Plus size={28} /></button>
        <MobileNavItem active={activeView === 'customers'} icon={<Users size={24} />} onClick={() => setActiveView('customers')} />
        <MobileNavItem active={activeView === 'settings'} icon={<Settings size={24} />} onClick={() => setActiveView('settings')} />
      </nav>

      {isModalOpen && (
        <AppointmentModal 
          appointment={selectedAppointment}
          onClose={() => setIsModalOpen(false)}
          onSave={selectedAppointment ? handleUpdateAppointment : handleAddAppointment}
          customers={customers}
          onAddCustomer={handleAddCustomer}
          services={services}
          staff={staff}
          templates={templates}
        />
      )}
    </div>
  );
};

interface NavItemProps { active: boolean; icon: React.ReactNode; label: string; onClick: () => void; }
const NavItem: React.FC<NavItemProps> = ({ active, icon, label, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-rose-50 text-rose-600 font-bold shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}>{icon}{label}</button>
);
const MobileNavItem: React.FC<Omit<NavItemProps, 'label'>> = ({ active, icon, onClick }) => (
  <button onClick={onClick} className={`p-2 transition-colors ${active ? 'text-rose-600' : 'text-slate-400'}`}>{icon}</button>
);
export default App;
