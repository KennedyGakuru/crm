import React, { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Sidebar } from './components/SideBar'
import ClientList from './components/ClientList';
import ActivityFeed from './components/ActivityFeed';
import ContactDetail from './components/ContactDetail';
import ContactsPage from './components/ContactsPage';
import CalendarPage from '../../components/CalendarPage';
import EmailsPage from './components/EmailsPage';
import TagsPage from './components/TagsPage';
import SettingsPage from './components/SettingsPage';
import { useTheme } from './contexts/ThemeContext';

interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'active' | 'inactive' | 'pending';
  tags: string[];
  lastContact: string;
  starred: boolean;
}

function App() {
  const [activeSection, setActiveSection] = useState('clients');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const { actualTheme } = useTheme();
  
  const [clients, setClients] = useLocalStorage<Client[]>('crm-clients', [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah@techstartup.com',
      phone: '+1 (555) 123-4567',
      company: 'Tech Startup Inc.',
      status: 'active',
      tags: ['VIP', 'Tech'],
      lastContact: '2 days ago',
      starred: true,
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael@designagency.com',
      phone: '+1 (555) 987-6543',
      company: 'Creative Design Agency',
      status: 'active',
      tags: ['Design', 'Agency'],
      lastContact: '1 week ago',
      starred: false,
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      email: 'emily@consulting.com',
      phone: '+1 (555) 456-7890',
      company: 'Business Consulting',
      status: 'pending',
      tags: ['Consulting', 'New'],
      lastContact: '3 days ago',
      starred: true,
    },
    {
      id: 4,
      name: 'David Wilson',
      email: 'david@ecommerce.com',
      phone: '+1 (555) 321-0987',
      company: 'E-commerce Solutions',
      status: 'inactive',
      tags: ['E-commerce'],
      lastContact: '2 weeks ago',
      starred: false,
    },
  ]);

  const handleSelectClient = (client: Client) => {
    setSelectedClient(client);
  };

  const handleCloseDetail = () => {
    setSelectedClient(null);
  };

  const handleAddClient = (newClient: Client) => {
    setClients([...clients, newClient]);
  };

  const handleUpdateClient = (updatedClient: Client) => {
    setClients(clients.map(client => 
      client.id === updatedClient.id ? updatedClient : client
    ));
    if (selectedClient?.id === updatedClient.id) {
      setSelectedClient(updatedClient);
    }
  };

  const handleDeleteClient = (clientId: number) => {
    setClients(clients.filter(client => client.id !== clientId));
    if (selectedClient?.id === clientId) {
      setSelectedClient(null);
    }
  };

  const renderMainContent = () => {
    switch (activeSection) {
      case 'clients':
        return (
          <>
            <ClientList 
              onSelectClient={handleSelectClient} 
              selectedClientId={selectedClient?.id || null}
              clients={clients}
              onAddClient={handleAddClient}
              onUpdateClient={handleUpdateClient}
              onDeleteClient={handleDeleteClient}
            />
            <ActivityFeed />
          </>
        );
      case 'contacts':
        return <ContactsPage />;
      case 'calendar':
        return <CalendarPage />;
      case 'emails':
        return <EmailsPage />;
      case 'tags':
        return <TagsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return (
          <div className="flex-1 flex items-center justify-center bg-white">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
              </h2>
              <p className="text-gray-500">This section is coming soon</p>
            </div>
          </div>
        );
    }
  };
  return (
    <div className="flex flex-col lg:flex-row h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-200">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 p-4 flex items-center justify-between shadow-sm">
        <button
          onClick={() => setIsMobileSidebarOpen(true)}
          className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">CRM</h1>
        <div className="w-10"></div> {/* Spacer for centering */}
      </div>
      
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
      />
      
      <div className="flex-1 flex overflow-hidden lg:ml-0">
        {renderMainContent()}
      </div>
      
      {activeSection === 'clients' && (
        <ContactDetail 
          client={selectedClient} 
          onClose={handleCloseDetail}
          onUpdateClient={handleUpdateClient}
          onDeleteClient={handleDeleteClient}
        />
      )}
    </div>
  );
}

export default App;