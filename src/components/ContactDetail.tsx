import React from 'react';
import { Mail, Phone, MapPin, Building, Calendar, Star, Edit2, Trash2, MessageCircle, User, X } from 'lucide-react';
import { sendEmail, makePhoneCall } from '../utils/emailService';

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
  address?: string;
  notes?: string;
  joinDate?: string;
}

interface ContactDetailProps {
  client: Client | null;
  onClose: () => void;
  onUpdateClient: (client: Client) => void;
  onDeleteClient: (clientId: number) => void;
}

const ContactDetail: React.FC<ContactDetailProps> = ({ 
  client, 
  onClose, 
  onUpdateClient, 
  onDeleteClient 
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleEmailClient = async () => {
    if (!client) return;
    
    const subject = `Follow up with ${client.name}`;
    const body = `Hi ${client.name},\n\nI hope this email finds you well.\n\nBest regards`;
    
    const result = await sendEmail(client.email, subject, body);
    if (result.success) {
      console.log('Email sent successfully');
    }
  };

  const handleCallClient = () => {
    if (!client) return;
    makePhoneCall(client.phone);
  };

  const handleToggleStar = () => {
    if (!client) return;
    onUpdateClient({ ...client, starred: !client.starred });
  };

  const handleDeleteClient = () => {
    if (!client) return;
    if (confirm(`Are you sure you want to delete ${client.name}?`)) {
      onDeleteClient(client.id);
      onClose();
    }
  };

  return (
    <div className={`fixed right-0 top-0 w-full sm:w-96 bg-white dark:bg-gray-800 border-l border-gray-100 dark:border-gray-700 h-screen overflow-auto transform transition-transform duration-300 ease-in-out z-50 shadow-xl ${
      client ? 'translate-x-0' : 'translate-x-full'
    }`}>
      {!client && (
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
              <User className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-600 dark:text-gray-300 font-medium">Select a client to view details</p>
          </div>
        </div>
      )}
      
      {client && (
        <>
      <div className="p-6 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Contact Details</h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 dark:text-gray-300 hover:text-gray-600 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex flex-col sm:flex-row items-start justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center shadow-lg">
              <span className="text-lg font-bold text-white">
                {client.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div className="ml-4">
              <div className="flex items-center">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{client.name}</h2>
                <button
                  onClick={handleToggleStar}
                  className={`ml-2 ${client.starred ? 'text-yellow-500' : 'text-gray-300 hover:text-yellow-400'}`}
                >
                  <Star className={`w-5 h-5 drop-shadow-sm ${client.starred ? 'fill-current' : ''}`} />
                </button>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">{client.company}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:shadow-sm">
              <Edit2 className="w-4 h-4" />
            </button>
            <button 
              onClick={handleDeleteClient}
              className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-all duration-200 hover:shadow-sm"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="mt-4">
          <span className={`inline-flex px-4 py-1.5 text-sm font-semibold rounded-full shadow-sm ${getStatusColor(client.status)}`}>
            {client.status}
          </span>
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">Contact Information</h3>
          <div className="space-y-3">
            <div className="flex items-center">
              <Mail className="w-4 h-4 text-gray-400 dark:text-gray-500 mr-3" />
              <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{client.email}</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 text-gray-400 dark:text-gray-500 mr-3" />
              <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{client.phone}</span>
            </div>
            <div className="flex items-center">
              <Building className="w-4 h-4 text-gray-400 dark:text-gray-500 mr-3" />
              <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{client.company}</span>
            </div>
            <div className="flex items-center">
              <MapPin className="w-4 h-4 text-gray-400 dark:text-gray-500 mr-3" />
              <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">New York, NY</span>
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {client.tags.map((tag, index) => (
              <span key={index} className="inline-flex px-3 py-1 text-xs font-semibold bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 rounded-full shadow-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-7 h-7 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center shadow-sm">
                <Mail className="w-3 h-3 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-900 dark:text-white font-medium">Email sent</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-7 h-7 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center shadow-sm">
                <Phone className="w-3 h-3 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-900 dark:text-white font-medium">Phone call</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">Notes</h3>
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-700 dark:to-blue-900/50 rounded-xl p-4 border border-gray-100 dark:border-gray-600 shadow-sm">
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              Interested in expanding their current project. Follow up next week about additional services.
            </p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
          <button 
            onClick={handleEmailClient}
            className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center shadow-md hover:shadow-lg"
          >
            <Mail className="w-4 h-4 mr-2" />
            Email
          </button>
          <button 
            onClick={handleCallClient}
            className="flex-1 px-4 py-2.5 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-600 dark:to-gray-700 text-gray-700 dark:text-gray-300 text-sm font-semibold rounded-lg hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-500 dark:hover:to-gray-600 transition-all duration-200 flex items-center justify-center shadow-sm hover:shadow-md"
          >
            <Phone className="w-4 h-4 mr-2" />
            Call
          </button>
        </div>
      </div>
        </>
      )}
    </div>
  );
};

export default ContactDetail;