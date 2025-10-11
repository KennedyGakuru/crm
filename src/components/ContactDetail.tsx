import React, { useState } from 'react';
import { Mail, Phone, MapPin, Building, Star, Edit2, Trash2, User, X, Calendar, Clock, MessageSquare, FileText, ExternalLink, Copy, Check } from 'lucide-react';
import EditClientModal from './EditClientModal';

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

interface ContactDetailProps {
  client: Client | null;
  onClose: () => void;
  onUpdateClient: (client: Client) => void;
  onDeleteClient: (clientId: string) => void;
}

const ContactDetail: React.FC<ContactDetailProps> = ({ 
  client, 
  onClose, 
  onUpdateClient, 
  onDeleteClient 
}) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'activity' | 'notes'>('overview');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800';
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600';
    }
  };

  const handleEmailClient = () => {
    if (!client) return;
    window.location.href = `mailto:${client.email}?subject=Follow up with ${client.name}`;
    
    // Update last contact
    onUpdateClient({
      ...client,
      lastContact: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  };

  const handleCallClient = () => {
    if (!client) return;
    window.location.href = `tel:${client.phone}`;
    
    // Update last contact
    onUpdateClient({
      ...client,
      lastContact: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  };

  const handleToggleStar = () => {
    if (!client) return;
    onUpdateClient({ ...client, starred: !client.starred, updatedAt: new Date().toISOString() });
  };

  const handleDeleteClient = () => {
    if (!client) return;
    if (confirm(`Are you sure you want to delete ${client.name}?`)) {
      onDeleteClient(client.id);
      onClose();
    }
  };

  const handleEditClick = () => {
    setIsEditModalOpen(true);
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return date.toLocaleDateString();
  };

  const renderOverviewTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider flex items-center">
          <Mail className="w-4 h-4 mr-2" />
          Contact Information
        </h3>
        <div className="space-y-3">
          <div className="group flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <div className="flex items-center flex-1 min-w-0">
              <Mail className="w-4 h-4 text-blue-500 dark:text-blue-400 mr-3 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Email</p>
                <a href={`mailto:${client?.email}`} className="text-sm text-gray-900 dark:text-gray-100 font-medium hover:text-blue-600 dark:hover:text-blue-400 truncate block">
                  {client?.email}
                </a>
              </div>
            </div>
            <button
              onClick={() => handleCopy(client?.email || '', 'email')}
              className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded transition-all"
              title="Copy email"
            >
              {copiedField === 'email' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          
          <div className="group flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <div className="flex items-center flex-1 min-w-0">
              <Phone className="w-4 h-4 text-green-500 dark:text-green-400 mr-3 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Phone</p>
                <a href={`tel:${client?.phone}`} className="text-sm text-gray-900 dark:text-gray-100 font-medium hover:text-green-600 dark:hover:text-green-400 truncate block">
                  {client?.phone}
                </a>
              </div>
            </div>
            <button
              onClick={() => handleCopy(client?.phone || '', 'phone')}
              className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded transition-all"
              title="Copy phone"
            >
              {copiedField === 'phone' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          
          <div className="flex items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <Building className="w-4 h-4 text-purple-500 dark:text-purple-400 mr-3 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Company</p>
              <p className="text-sm text-gray-900 dark:text-gray-100 font-medium truncate">{client?.company}</p>
            </div>
          </div>
          
          {client?.address && (
            <div className="flex items-start p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <MapPin className="w-4 h-4 text-red-500 dark:text-red-400 mr-3 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Address</p>
                <p className="text-sm text-gray-900 dark:text-gray-100 font-medium leading-relaxed">{client.address}</p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {client?.tags && client.tags.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider flex items-center">
            <FileText className="w-4 h-4 mr-2" />
            Tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {client.tags.map((tag, index) => (
              <span key={index} className="inline-flex px-3 py-1.5 text-xs font-semibold bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 text-blue-800 dark:text-blue-300 rounded-full shadow-sm border border-blue-200 dark:border-blue-800">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderActivityTab = () => (
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider flex items-center">
        <Clock className="w-4 h-4 mr-2" />
        Timeline
      </h3>
      <div className="space-y-3">
        <div className="flex items-start space-x-3 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/10 rounded-xl border border-blue-200 dark:border-blue-800 shadow-sm">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-900 dark:text-white font-semibold mb-1">Last Contact</p>
            <p className="text-xs font-medium text-blue-700 dark:text-blue-300 mb-1">
              {formatDate(client?.lastContact || '')}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {new Date(client?.lastContact || '').toLocaleString()}
            </p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-900/10 rounded-xl border border-green-200 dark:border-green-800 shadow-sm">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-900 dark:text-white font-semibold mb-1">Client Since</p>
            <p className="text-xs font-medium text-green-700 dark:text-green-300 mb-1">
              {formatDate(client?.createdAt || '')}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {new Date(client?.createdAt || '').toLocaleString()}
            </p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-900/10 rounded-xl border border-purple-200 dark:border-purple-800 shadow-sm">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-900 dark:text-white font-semibold mb-1">Last Updated</p>
            <p className="text-xs font-medium text-purple-700 dark:text-purple-300 mb-1">
              {formatDate(client?.updatedAt || '')}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {new Date(client?.updatedAt || '').toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotesTab = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center">
          <MessageSquare className="w-4 h-4 mr-2" />
          Notes
        </h3>
        <button
          onClick={handleEditClick}
          className="text-xs px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors font-medium"
        >
          Edit Notes
        </button>
      </div>
      {client?.notes ? (
        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-xl p-4 border border-amber-200 dark:border-amber-800 shadow-sm">
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
            {client.notes}
          </p>
        </div>
      ) : (
        <div className="text-center py-12 px-4 bg-gray-50 dark:bg-gray-800 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700">
          <MessageSquare className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">No notes yet</p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mb-3">Add notes to keep track of important information</p>
          <button
            onClick={handleEditClick}
            className="text-xs px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
          >
            Add Notes
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      <div className={`fixed right-0 top-0 w-full sm:w-96 lg:w-[28rem] bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 h-screen overflow-auto transform transition-transform duration-300 ease-in-out z-40 shadow-2xl ${
        client ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {!client ? (
          <div className="h-full flex items-center justify-center p-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <User className="w-12 h-12 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Client Selected</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Click on any client to view their details</p>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Client Details</h2>
                  <button 
                    onClick={onClose}
                    className="p-2 text-gray-400 dark:text-gray-300 hover:text-gray-600 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Client Header Card */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-4 border border-blue-100 dark:border-blue-800 shadow-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center flex-1 min-w-0">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg flex-shrink-0">
                        <span className="text-xl font-bold text-white">
                          {client.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-3 flex-1 min-w-0">
                        <div className="flex items-center mb-1">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate">{client.name}</h3>
                          <button
                            onClick={handleToggleStar}
                            className={`ml-2 flex-shrink-0 transition-colors ${client.starred ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-600 hover:text-yellow-400'}`}
                          >
                            <Star className={`w-5 h-5 drop-shadow-sm ${client.starred ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 font-medium truncate">{client.company}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex px-3 py-1.5 text-xs font-semibold rounded-full shadow-sm border ${getStatusColor(client.status)}`}>
                      {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
                    </span>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={handleEditClick}
                        className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-all duration-200"
                        title="Edit Client"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={handleDeleteClient}
                        className="p-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-all duration-200"
                        title="Delete Client"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-gray-200 dark:border-gray-700 px-4 sm:px-6">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                    activeTab === 'overview'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('activity')}
                  className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                    activeTab === 'activity'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  Activity
                </button>
                <button
                  onClick={() => setActiveTab('notes')}
                  className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                    activeTab === 'notes'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  Notes
                </button>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-4 sm:p-6">
              {activeTab === 'overview' && renderOverviewTab()}
              {activeTab === 'activity' && renderActivityTab()}
              {activeTab === 'notes' && renderNotesTab()}
              
              {/* Action Buttons */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={handleEmailClient}
                    className="px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center shadow-md hover:shadow-lg"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email
                  </button>
                  <button 
                    onClick={handleCallClient}
                    className="px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-sm font-semibold rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-200 flex items-center justify-center shadow-md hover:shadow-lg"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      
      {/* Edit Modal */}
      {client && (
        <EditClientModal
          isOpen={isEditModalOpen}
          client={client}
          onClose={() => setIsEditModalOpen(false)}
          onUpdateClient={onUpdateClient}
          onDeleteClient={(clientToDelete) => {
            onDeleteClient(clientToDelete.id);
            setIsEditModalOpen(false);
            onClose();
          }}
        />
      )}
    </>
  );
};

export default ContactDetail;