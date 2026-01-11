
import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Users, 
  Settings, 
  LayoutDashboard, 
  Plus, 
  Search,
  MessageCircle,
  Clock,
  User,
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
} from './types';
import { 
  INITIAL_SERVICES, 
  INITIAL_STAFF, 
  DEFAULT_TEMPLATES 
} from './constants';
import Dashboard from './views/Dashboard';
import Appointments from './views/Appointments';
import Customers from './views/Customers';
import SettingsView from './views/Settings';
import AppointmentModal from './components/AppointmentModal';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [services] = useState<Service[]>(INITIAL_SERVICES);
  const [staff] = useState<Staff[]>(INITIAL_STAFF);
  const [templates] = useState<MessageTemplate[]>(DEFAULT_TEMPLATES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | undefined>();

  // Load from local storage on mount
  useEffect(() => {
    const savedApps = localStorage.getItem('glambook_appointments');
    const savedCusts = localStorage.getItem('glambook_customers');
    if (savedApps) setAppointments(JSON.parse(savedApps));
    if (savedCusts) setCustomers(JSON.parse(savedCusts));
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('glambook_appointments', JSON.stringify(appointments));
    localStorage.setItem('glambook_customers', JSON.stringify(customers));
  }, [appointments, customers]);

  const handleAddAppointment = (newApp: Appointment) => {
    setAppointments(prev => [...prev, newApp]);
    setIsModalOpen(false);
  };

  const handleUpdateAppointment = (updatedApp: Appointment) => {
    setAppointments(prev => prev.map(app => app.id === updatedApp.id ? updatedApp : app));
    setSelectedAppointment(undefined);
    setIsModalOpen(false);
  };

  const handleDeleteAppointment = (id: string) => {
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
            onUpdateStatus={(id, status) => handleUpdateAppointment({...appointments.find(a => a.id === id)!, status})}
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
            onUpdateStatus={(id, status) => handleUpdateAppointment({...appointments.find(a => a.id === id)!, status})}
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

  return (
    <div className="min-h-screen pb-20 md:pb-0 md:pl-64">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-slate-200 z-30">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center text-white">
              <Scissors size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-rose-600">GlamBook</h1>
          </div>
          
          <nav className="space-y-1">
            <NavItem 
              active={activeView === 'dashboard'} 
              icon={<LayoutDashboard size={20} />} 
              label="Dashboard" 
              onClick={() => setActiveView('dashboard')} 
            />
            <NavItem 
              active={activeView === 'appointments'} 
              icon={<Calendar size={20} />} 
              label="Appointments" 
              onClick={() => setActiveView('appointments')} 
            />
            <NavItem 
              active={activeView === 'customers'} 
              icon={<Users size={20} />} 
              label="Customers" 
              onClick={() => setActiveView('customers')} 
            />
            <NavItem 
              active={activeView === 'settings'} 
              icon={<Settings size={20} />} 
              label="Settings" 
              onClick={() => setActiveView('settings')} 
            />
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-slate-100">
          <button 
            onClick={() => {
              setSelectedAppointment(undefined);
              setIsModalOpen(true);
            }}
            className="w-full flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-medium py-3 px-4 rounded-xl transition-all shadow-lg shadow-rose-200"
          >
            <Plus size={20} />
            New Appointment
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="p-4 md:p-8 max-w-6xl mx-auto">
        {renderView()}
      </main>

      {/* Bottom Nav - Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-40">
        <MobileNavItem active={activeView === 'dashboard'} icon={<LayoutDashboard size={24} />} onClick={() => setActiveView('dashboard')} />
        <MobileNavItem active={activeView === 'appointments'} icon={<Calendar size={24} />} onClick={() => setActiveView('appointments')} />
        <button 
          onClick={() => {
            setSelectedAppointment(undefined);
            setIsModalOpen(true);
          }}
          className="bg-rose-500 text-white rounded-full p-3 -mt-8 shadow-lg shadow-rose-200 border-4 border-slate-50"
        >
          <Plus size={28} />
        </button>
        <MobileNavItem active={activeView === 'customers'} icon={<Users size={24} />} onClick={() => setActiveView('customers')} />
        <MobileNavItem active={activeView === 'settings'} icon={<Settings size={24} />} onClick={() => setActiveView('settings')} />
      </nav>

      {/* Appointment Modal */}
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

interface NavItemProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ active, icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      active 
        ? 'bg-rose-50 text-rose-600 font-semibold' 
        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
    }`}
  >
    {icon}
    {label}
  </button>
);

const MobileNavItem: React.FC<Omit<NavItemProps, 'label'>> = ({ active, icon, onClick }) => (
  <button 
    onClick={onClick}
    className={`p-2 transition-colors ${active ? 'text-rose-600' : 'text-slate-400'}`}
  >
    {icon}
  </button>
);

export default App;
