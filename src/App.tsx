import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Client, Contact, Event, Tag, Activity } from './types';
import Sidebar from './components/SideBar';
import ClientList from './components/ClientList';
import ActivityFeed from './components/ActivityFeed';
import ContactDetail from './components/ContactDetail';
import ContactsPage from './components/ContactPage';
import CalendarPage from './components/CalenderPage';
import EmailsPage from './components/EmailsPage';
import TagsPage from './components/TagsPage';
import SettingsPage from './components/SettingsPage';
import { useTheme } from './context/ThemeContext';
import { createActivity } from './utils/dataService';

function App() {
  const [activeSection, setActiveSection] = useState('clients');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const { actualTheme } = useTheme();
  
  // Dynamic data with local storage
  const [clients, setClients] = useLocalStorage<Client[]>('crm-clients', []);
  const [contacts, setContacts] = useLocalStorage<Contact[]>('crm-contacts', []);
  const [events, setEvents] = useLocalStorage<Event[]>('crm-events', []);
  const [tags, setTags] = useLocalStorage<Tag[]>('crm-tags', []);
  const [activities, setActivities] = useLocalStorage<Activity[]>('crm-activities', []);

  const handleSelectClient = (client: Client) => {
    setSelectedClient(client);
  };

  const handleCloseDetail = () => {
    setSelectedClient(null);
  };

  const handleAddClient = (newClient: Client) => {
    setClients([...clients, newClient]);
    
    // Add activity
    const activity = createActivity({
      type: 'contact_added',
      title: 'New client added',
      description: `${newClient.name} was added to the CRM`,
      timestamp: new Date().toISOString(),
      clientId: newClient.id
    });
    setActivities([activity, ...activities]);
  };

  const handleUpdateClient = (updatedClient: Client) => {
    setClients(clients.map(client => 
      client.id === updatedClient.id ? updatedClient : client
    ));
    if (selectedClient?.id === updatedClient.id) {
      setSelectedClient(updatedClient);
    }
    
    // Add activity
    const activity = createActivity({
      type: 'note',
      title: 'Client updated',
      description: `${updatedClient.name} information was updated`,
      timestamp: new Date().toISOString(),
      clientId: updatedClient.id
    });
    setActivities([activity, ...activities]);
  };

  const handleDeleteClient = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    setClients(clients.filter(client => client.id !== clientId));
    if (selectedClient?.id === clientId) {
      setSelectedClient(null);
    }
    
    // Add activity
    if (client) {
      const activity = createActivity({
        type: 'note',
        title: 'Client removed',
        description: `${client.name} was removed from the CRM`,
        timestamp: new Date().toISOString()
      });
      setActivities([activity, ...activities]);
    }
  };

  const handleAddEvent = (newEvent: Event) => {
    setEvents([...events, newEvent]);
    
    // Add activity
    const activity = createActivity({
      type: 'meeting',
      title: 'Event scheduled',
      description: `${newEvent.title} scheduled for ${newEvent.date}`,
      timestamp: new Date().toISOString()
    });
    setActivities([activity, ...activities]);
  };

  const handleAddContact = (newContact: Contact) => {
    setContacts([...contacts, newContact]);
    
    // Add activity
    const activity = createActivity({
      type: 'contact_added',
      title: 'New contact added',
      description: `${newContact.name} was added to contacts`,
      timestamp: new Date().toISOString()
    });
    setActivities([activity, ...activities]);
  };

  const handleAddTag = (newTag: Tag) => {
    setTags([...tags, newTag]);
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
            <ActivityFeed activities={activities} />
          </>
        );
      case 'contacts':
        return (
          <ContactsPage 
            contacts={contacts}
            onAddContact={handleAddContact}
            onUpdateContact={(updatedContact) => {
              setContacts(contacts.map(contact => 
                contact.id === updatedContact.id ? updatedContact : contact
              ));
            }}
            onDeleteContact={(contactId) => {
              setContacts(contacts.filter(contact => contact.id !== contactId));
            }}
          />
        );
      case 'calendar':
        return (
          <CalendarPage 
            events={events}
            onAddEvent={handleAddEvent}
            onUpdateEvent={(updatedEvent) => {
              setEvents(events.map(event => 
                event.id === updatedEvent.id ? updatedEvent : event
              ));
            }}
            onDeleteEvent={(eventId) => {
              setEvents(events.filter(event => event.id !== eventId));
            }}
          />
        );
      case 'emails':
        return <EmailsPage />;
      case 'tags':
        return (
          <TagsPage 
            tags={tags}
            onAddTag={handleAddTag}
            onUpdateTag={(updatedTag) => {
              setTags(tags.map(tag => 
                tag.id === updatedTag.id ? updatedTag : tag
              ));
            }}
            onDeleteTag={(tagId) => {
              setTags(tags.filter(tag => tag.id !== tagId));
            }}
          />
        );
      case 'settings':
        return <SettingsPage />;
      default:
        return (
          <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-900">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
              </h2>
              <p className="text-gray-500 dark:text-gray-400">This section is ready for your data</p>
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
        <div className="w-10"></div>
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