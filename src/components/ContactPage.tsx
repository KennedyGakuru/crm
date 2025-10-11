import React, { useState } from 'react';
import { Search, Plus, Phone, Mail, MapPin, MoreHorizontal, Star, Edit2, Trash2, Building } from 'lucide-react';
import AddContactModal from './AddContactModal';

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  location: string;
  starred: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

interface ContactsPageProps {
  contacts: Contact[];
  onAddContact: (newContact: Contact) => void;
  onUpdateContact: (updatedContact: Contact) => void;
  onDeleteContact: (contactId: string) => void;
}

const ContactsPage: React.FC<ContactsPageProps> = ({
  contacts,
  onAddContact,
  onUpdateContact,
  onDeleteContact
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTag, setFilterTag] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = filterTag === 'all' || contact.tags.some(tag => tag.toLowerCase() === filterTag.toLowerCase());
    
    return matchesSearch && matchesTag;
  });

  const handleAddContact = (contactData: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newContact: Contact = {
      ...contactData,
      id: `contact-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: now,
      updatedAt: now
    };
    
    onAddContact(newContact);
    setIsAddModalOpen(false);
  };

  const toggleStar = (contactId: string) => {
    const contact = contacts.find(c => c.id === contactId);
    if (contact) {
      onUpdateContact({ 
        ...contact, 
        starred: !contact.starred,
        updatedAt: new Date().toISOString()
      });
    }
  };

  const handleEmailContact = (contact: Contact) => {
    window.location.href = `mailto:${contact.email}?subject=Hello ${contact.name}`;
  };

  const handleCallContact = (contact: Contact) => {
    window.location.href = `tel:${contact.phone}`;
  };

  const handleDeleteContact = (contact: Contact) => {
    if (confirm(`Are you sure you want to delete ${contact.name}?`)) {
      onDeleteContact(contact.id);
    }
  };

  // Get unique tags for filter
  const allTags = Array.from(new Set(contacts.flatMap(contact => contact.tags)));

  return (
    <>
      <div className="flex-1 bg-white dark:bg-gray-900">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Contacts</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {contacts.length} total contacts
              </p>
            </div>
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center shadow-md hover:shadow-lg"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Contact
            </button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
              <input
                type="text"
                placeholder="Search contacts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={filterTag}
              onChange={(e) => setFilterTag(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Tags</option>
              {allTags.map(tag => (
                <option key={tag} value={tag.toLowerCase()}>{tag}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="p-6">
          {contacts.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No contacts yet</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">Get started by adding your first contact</p>
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Add Your First Contact
              </button>
            </div>
          ) : filteredContacts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No contacts found matching your search</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {filteredContacts.map((contact) => (
                <div key={contact.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 sm:p-6 hover:shadow-md dark:hover:shadow-gray-900/50 transition-all duration-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center flex-1 min-w-0">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                        <span className="text-sm sm:text-lg font-semibold text-white">
                          {contact.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-2 sm:ml-3 min-w-0 flex-1">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white truncate">{contact.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{contact.position}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 ml-2 flex-shrink-0">
                      <button
                        onClick={() => toggleStar(contact.id)}
                        className={`p-1 rounded transition-colors ${contact.starred ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600 hover:text-yellow-400'}`}
                        title={contact.starred ? 'Unstar' : 'Star'}
                      >
                        <Star className={`w-4 h-4 ${contact.starred ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Building className="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                      <span className="truncate">{contact.company}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Mail className="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                      <span className="truncate">{contact.email}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Phone className="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                      <span className="truncate">{contact.phone}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <MapPin className="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                      <span className="truncate">{contact.location}</span>
                    </div>
                  </div>
                  
                  {contact.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {contact.tags.map((tag, index) => (
                        <span key={index} className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => handleEmailContact(contact)}
                      className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
                      title="Send Email"
                    >
                      <Mail className="w-4 h-4 mr-1" />
                      Email
                    </button>
                    <button 
                      onClick={() => handleCallContact(contact)}
                      className="flex-1 px-3 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center"
                      title="Make Call"
                    >
                      <Phone className="w-4 h-4 mr-1" />
                      Call
                    </button>
                    <button 
                      onClick={() => handleDeleteContact(contact)}
                      className="px-3 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm font-medium rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors duration-200 flex items-center justify-center"
                      title="Delete Contact"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* Add Contact Modal */}
      <AddContactModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddContact={handleAddContact}
      />
    </>
  );
};

export default ContactsPage;