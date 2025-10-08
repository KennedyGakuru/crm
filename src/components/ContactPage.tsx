import React, { useState } from 'react';
import { Search, Plus, Phone, Mail, MapPin, MoreHorizontal, Star, Filter } from 'lucide-react';

interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  location: string;
  starred: boolean;
  tags: string[];
}

const ContactsPage: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: 1,
      name: 'Alex Thompson',
      email: 'alex@techcorp.com',
      phone: '+1 (555) 234-5678',
      company: 'TechCorp',
      position: 'CTO',
      location: 'San Francisco, CA',
      starred: true,
      tags: ['Tech', 'Decision Maker']
    },
    {
      id: 2,
      name: 'Maria Garcia',
      email: 'maria@designstudio.com',
      phone: '+1 (555) 345-6789',
      company: 'Design Studio',
      position: 'Creative Director',
      location: 'New York, NY',
      starred: false,
      tags: ['Design', 'Creative']
    },
    {
      id: 3,
      name: 'James Wilson',
      email: 'james@startup.io',
      phone: '+1 (555) 456-7890',
      company: 'Startup Inc',
      position: 'Founder',
      location: 'Austin, TX',
      starred: true,
      tags: ['Startup', 'Founder']
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterTag, setFilterTag] = useState('all');

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = filterTag === 'all' || contact.tags.some(tag => tag.toLowerCase() === filterTag.toLowerCase());
    
    return matchesSearch && matchesTag;
  });

  const toggleStar = (contactId: number) => {
    setContacts(contacts.map(contact => 
      contact.id === contactId ? { ...contact, starred: !contact.starred } : contact
    ));
  };

  return (
    <div className="flex-1 bg-white">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Contacts</h2>
            <p className="text-sm text-gray-500 mt-1">Manage your professional network</p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Add Contact
          </button>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={filterTag}
            onChange={(e) => setFilterTag(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent hidden sm:block"
          >
            <option value="all">All Tags</option>
            <option value="tech">Tech</option>
            <option value="design">Design</option>
            <option value="startup">Startup</option>
            <option value="founder">Founder</option>
          </select>
        </div>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredContacts.map((contact) => (
            <div key={contact.id} className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-sm sm:text-lg font-medium text-gray-700">
                      {contact.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="ml-2 sm:ml-3">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900">{contact.name}</h3>
                    <p className="text-sm text-gray-500">{contact.position}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleStar(contact.id)}
                    className={`p-1 rounded ${contact.starred ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}`}
                  >
                    <Star className={`w-4 h-4 ${contact.starred ? 'fill-current' : ''}`} />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-gray-600">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Mail className="w-4 h-4 mr-2 text-gray-400" />
                  <span className="truncate">{contact.email}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="w-4 h-4 mr-2 text-gray-400" />
                  {contact.phone}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                  <span className="truncate">{contact.location}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {contact.tags.map((tag, index) => (
                  <span key={index} className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <button className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center">
                  <Mail className="w-4 h-4 mr-1" />
                  Email
                </button>
                <button className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center">
                  <Phone className="w-4 h-4 mr-1" />
                  Call
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactsPage;