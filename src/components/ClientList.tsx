import React, { useState } from 'react';
import { Search, Star, Phone, Mail, Plus, Edit2, Trash2 } from 'lucide-react';
import AddClientModal from './AddClientModal';

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'active' | 'inactive' | 'pending';
  tags: string[];
  lastContact: string;
  starred: boolean;
  address?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface ClientListProps {
  onSelectClient: (client: Client) => void;
  selectedClientId: string | null;
  clients: Client[];
  onAddClient: (client: Client) => void;
  onUpdateClient: (client: Client) => void;
  onDeleteClient: (clientId: string) => void;
}

const ClientList: React.FC<ClientListProps> = ({ 
  onSelectClient, 
  selectedClientId, 
  clients, 
  onAddClient, 
  onUpdateClient, 
  onDeleteClient 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterTag, setFilterTag] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  // Search function
  const searchClients = (clients: Client[], term: string) => {
    if (!term) return clients;
    const lowerTerm = term.toLowerCase();
    return clients.filter(client =>
      client.name.toLowerCase().includes(lowerTerm) ||
      client.email.toLowerCase().includes(lowerTerm) ||
      client.company.toLowerCase().includes(lowerTerm)
    );
  };

  // Filter by status
  const filterClientsByStatus = (clients: Client[], status: string) => {
    if (status === 'all') return clients;
    return clients.filter(client => client.status === status);
  };

  // Filter by tag
  const filterClientsByTag = (clients: Client[], tag: string) => {
    if (tag === 'all') return clients;
    return clients.filter(client =>
      client.tags.some(t => t.toLowerCase() === tag.toLowerCase())
    );
  };

  // Apply filters
  let filteredClients = searchClients(clients, searchTerm);
  filteredClients = filterClientsByStatus(filteredClients, filterStatus);
  filteredClients = filterClientsByTag(filteredClients, filterTag);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const handleAddClient = (clientData: Omit<Client, 'id' | 'createdAt' | 'updatedAt' | 'lastContact'>) => {
    const now = new Date().toISOString();
    const newClient: Client = {
      ...clientData,
      id: `client-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: now,
      updatedAt: now,
      lastContact: now
    };
    
    onAddClient(newClient);
    setIsAddModalOpen(false);
  };

  const handleEmailClient = (client: Client) => {
    window.location.href = `mailto:${client.email}?subject=Follow up with ${client.name}`;
    
    // Update last contact
    onUpdateClient({
      ...client,
      lastContact: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  };

  const handleCallClient = (client: Client) => {
    window.location.href = `tel:${client.phone}`;
    
    // Update last contact
    onUpdateClient({
      ...client,
      lastContact: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  };

  const handleDeleteClient = (client: Client) => {
    if (confirm(`Are you sure you want to delete ${client.name}?`)) {
      onDeleteClient(client.id);
    }
  };

  const handleToggleStar = (client: Client) => {
    onUpdateClient({
      ...client,
      starred: !client.starred,
      updatedAt: new Date().toISOString()
    });
  };

  // Get unique tags for filter
  const allTags = Array.from(new Set(clients.flatMap(client => client.tags)));

  return (
    <>
      <div className="flex-1 bg-white dark:bg-gray-900">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Clients</h2>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                {clients.length} total clients
              </p>
            </div>
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 sm:px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg font-medium text-sm sm:text-base flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Add Client</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
              <input
                type="text"
                placeholder="Search clients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>
            
            <div className="flex space-x-3 sm:space-x-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="flex-1 sm:flex-none px-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
              </select>
              
              <select
                value={filterTag}
                onChange={(e) => setFilterTag(e.target.value)}
                className="flex-1 sm:flex-none px-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium"
              >
                <option value="all">All Tags</option>
                {allTags.map(tag => (
                  <option key={tag} value={tag.toLowerCase()}>{tag}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        {clients.length === 0 ? (
          <div className="flex-1 flex items-center justify-center p-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No clients yet</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">Get started by adding your first client</p>
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Add Your First Client
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="overflow-auto hidden lg:block">
              <table className="w-full bg-white dark:bg-gray-900 min-w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border-b border-gray-200 dark:border-gray-600">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Client</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Contact</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Tags</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Last Contact</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-700">
                  {filteredClients.map((client) => (
                    <tr 
                      key={client.id}
                      onClick={() => onSelectClient(client)}
                      className={`hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 dark:hover:from-gray-800 dark:hover:to-blue-900/50 cursor-pointer transition-all duration-200 ${
                        selectedClientId === client.id ? 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/50 dark:to-indigo-900/50 shadow-sm' : ''
                      }`}
                    >
                      <td className="px-6 py-5 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center shadow-md">
                              <span className="text-sm font-semibold text-white">
                                {client.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="flex items-center">
                              <div className="text-sm font-semibold text-gray-900 dark:text-white">{client.name}</div>
                              {client.starred && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleToggleStar(client);
                                  }}
                                  className="ml-2 text-yellow-500 hover:text-yellow-600"
                                >
                                  <Star className="w-4 h-4 fill-current drop-shadow-sm" />
                                </button>
                              )}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">{client.company}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap">
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center text-sm text-gray-900 dark:text-white font-medium">
                            <Mail className="w-3 h-3 mr-2 text-gray-400 dark:text-gray-500" />
                            {client.email}
                          </div>
                          <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                            <Phone className="w-3 h-3 mr-2 text-gray-400 dark:text-gray-500" />
                            {client.phone}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap">
                        <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full shadow-sm ${getStatusColor(client.status)}`}>
                          {client.status}
                        </span>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap">
                        <div className="flex flex-wrap gap-1">
                          {client.tags.map((tag, index) => (
                            <span key={index} className="inline-flex px-2 py-1 text-xs font-semibold bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 text-blue-800 dark:text-blue-300 rounded-full shadow-sm">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400 font-medium">
                        {new Date(client.lastContact).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEmailClient(client);
                            }}
                            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 p-1 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200"
                            title="Send Email"
                          >
                            <Mail className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCallClient(client);
                            }}
                            className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 p-1 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors duration-200"
                            title="Make Call"
                          >
                            <Phone className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingClient(client);
                            }}
                            className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-300 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                            title="Edit Client"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteClient(client);
                            }}
                            className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 p-1 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors duration-200"
                            title="Delete Client"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Mobile Card View */}
            <div className="lg:hidden p-4 space-y-4">
              {filteredClients.map((client) => (
                <div
                  key={client.id}
                  onClick={() => onSelectClient(client)}
                  className={`bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-600 hover:shadow-md transition-all duration-200 cursor-pointer ${
                    selectedClientId === client.id ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/50' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center shadow-md">
                        <span className="text-sm font-semibold text-white">
                          {client.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-3">
                        <div className="flex items-center">
                          <h3 className="text-base font-semibold text-gray-900 dark:text-white">{client.name}</h3>
                          {client.starred && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleStar(client);
                              }}
                              className="ml-2 text-yellow-500"
                            >
                              <Star className="w-4 h-4 fill-current" />
                            </button>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">{client.company}</p>
                      </div>
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(client.status)}`}>
                      {client.status}
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Mail className="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500" />
                      <span className="truncate">{client.email}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Phone className="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500" />
                      {client.phone}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-2">
                    {client.tags.map((tag, index) => (
                      <span key={index} className="inline-flex px-2 py-1 text-xs font-semibold bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 text-blue-800 dark:text-blue-300 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                      Last contact: {new Date(client.lastContact).toLocaleDateString()}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEmailClient(client);
                        }}
                        className="text-blue-600 hover:text-blue-800 dark:text-blue-400 p-1 rounded"
                      >
                        <Mail className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCallClient(client);
                        }}
                        className="text-green-600 hover:text-green-800 dark:text-green-400 p-1 rounded"
                      >
                        <Phone className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingClient(client);
                        }}
                        className="text-gray-600 hover:text-gray-800 dark:text-gray-400 p-1 rounded"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      
      {/* Add Client Modal */}
      <AddClientModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddClient={handleAddClient}
      />
    </>
  );
};

export default ClientList;