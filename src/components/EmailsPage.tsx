import React, { useState } from 'react';
import { Search, Plus, Mail, Reply, Forward, Archive, Trash2, Star, Paperclip, Send } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface Email {
  id: number;
  from: string;
  to: string;
  subject: string;
  preview: string;
  content: string;
  date: string;
  read: boolean;
  starred: boolean;
  hasAttachment: boolean;
  labels: string[];
}

const EmailsPage: React.FC = () => {
  const { theme } = useTheme(); 
  const [emails, setEmails] = useState<Email[]>([
    {
      id: 1,
      from: 'sarah@techstartup.com',
      to: 'you@company.com',
      subject: 'Project Update - Q1 Deliverables',
      preview: 'Hi there! I wanted to give you a quick update on our Q1 project deliverables...',
      content: 'Hi there!\n\nI wanted to give you a quick update on our Q1 project deliverables. We\'re making great progress and should have everything ready by the deadline.\n\nBest regards,\nSarah',
      date: '2024-01-15 10:30 AM',
      read: false,
      starred: true,
      hasAttachment: false,
      labels: ['Client', 'Important']
    },
    {
      id: 2,
      from: 'michael@designagency.com',
      to: 'you@company.com',
      subject: 'Design Review Feedback',
      preview: 'Thanks for the latest designs! I have some feedback that I think will help...',
      content: 'Thanks for the latest designs!\n\nI have some feedback that I think will help improve the overall user experience. The color scheme looks great, but we might want to consider adjusting the typography.\n\nLet me know when you\'d like to discuss this further.\n\nBest,\nMichael',
      date: '2024-01-14 3:45 PM',
      read: true,
      starred: false,
      hasAttachment: true,
      labels: ['Client', 'Design']
    },
    {
      id: 3,
      from: 'emily@consulting.com',
      to: 'you@company.com',
      subject: 'Meeting Confirmation - Tomorrow 2 PM',
      preview: 'Just confirming our meeting scheduled for tomorrow at 2 PM...',
      content: 'Just confirming our meeting scheduled for tomorrow at 2 PM.\n\nWe\'ll be discussing the consulting proposal and next steps for the project.\n\nSee you then!\n\nEmily',
      date: '2024-01-13 11:20 AM',
      read: true,
      starred: false,
      hasAttachment: false,
      labels: ['Meeting', 'Consulting']
    }
  ]);

  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [isComposing, setIsComposing] = useState(false);

  const filteredEmails = emails.filter(email => {
    const matchesSearch = email.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         email.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         email.preview.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filter === 'all' || 
                         (filter === 'unread' && !email.read) ||
                         (filter === 'starred' && email.starred) ||
                         (filter === 'attachments' && email.hasAttachment);
    
    return matchesSearch && matchesFilter;
  });

  const markAsRead = (emailId: number) => {
    setEmails(emails.map(email => 
      email.id === emailId ? { ...email, read: true } : email
    ));
  };

  const toggleStar = (emailId: number) => {
    setEmails(emails.map(email => 
      email.id === emailId ? { ...email, starred: !email.starred } : email
    ));
  };

  const selectEmail = (email: Email) => {
    setSelectedEmail(email);
    if (!email.read) {
      markAsRead(email.id);
    }
  };

  return (
    <div className="flex-1 bg-white dark:bg-gray-900 flex flex-col lg:flex-row">
      <div className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-gray-700">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <button 
            onClick={() => setIsComposing(true)}
            className="w-full sm:w-auto lg:w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center mb-4"
          >
            <Plus className="w-4 h-4 mr-2" />
            Compose
          </button>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search emails..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 hidden lg:block">
          <div className="space-y-1">
            {[
              { key: 'all', label: 'All Mail', count: emails.length },
              { key: 'unread', label: 'Unread', count: emails.filter(e => !e.read).length },
              { key: 'starred', label: 'Starred', count: emails.filter(e => e.starred).length },
              { key: 'attachments', label: 'Attachments', count: emails.filter(e => e.hasAttachment).length }
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setFilter(item.key)}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-colors duration-200 ${
                  filter === item.key
                    ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full">
                  {item.count}
                </span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="overflow-auto max-h-96 lg:max-h-none">
          {filteredEmails.map((email) => (
            <div
              key={email.id}
              onClick={() => selectEmail(email)}
              className={`p-3 sm:p-4 border-b border-gray-100 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ${
                selectedEmail?.id === email.id ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800' : ''
              } ${!email.read ? 'bg-blue-25 dark:bg-gray-800/50' : ''}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleStar(email.id);
                    }}
                    className={`${email.starred ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600 hover:text-yellow-400'}`}
                  >
                    <Star className={`w-4 h-4 ${email.starred ? 'fill-current' : ''}`} />
                  </button>
                  {email.hasAttachment && (
                    <Paperclip className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                  )}
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline">{email.date.split(' ')[1]} {email.date.split(' ')[2]}</span>
              </div>
              
              <div className="mb-1">
                <p className={`text-sm ${!email.read ? 'font-semibold text-gray-900 dark:text-white' : 'font-medium text-gray-700 dark:text-gray-300'}`}>
                  <span className="truncate block">{email.from}</span>
                </p>
              </div>
              
              <div className="mb-2">
                <p className={`text-sm ${!email.read ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-900 dark:text-gray-200'}`}>
                  <span className="truncate block">{email.subject}</span>
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{email.preview}</p>
              </div>
              
              <div className="flex flex-wrap gap-1">
                {email.labels.map((label, index) => (
                  <span key={index} className="inline-flex px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full">
                    {label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        {selectedEmail ? (
          <>
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white truncate pr-4">{selectedEmail.subject}</h2>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Reply className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Forward className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Archive className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
                <div>
                  <p className="text-sm text-gray-900 dark:text-white truncate">From: {selectedEmail.from}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate">To: {selectedEmail.to}</p>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{selectedEmail.date}</p>
              </div>
            </div>
            
            <div className="flex-1 p-4 sm:p-6 bg-white dark:bg-gray-900">
              <div className="prose max-w-none">
                <div className="whitespace-pre-wrap text-gray-900 dark:text-gray-200">{selectedEmail.content}</div>
              </div>
            </div>
            
            <div className="p-4 sm:p-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center">
                  <Reply className="w-4 h-4 mr-2" />
                  Reply
                </button>
                <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center">
                  <Forward className="w-4 h-4 mr-2" />
                  Forward
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-900">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-gray-400 dark:text-gray-500" />
              </div>
              <p className="text-gray-500 dark:text-gray-400">Select an email to read</p>
            </div>
          </div>
        )}
      </div>
      
      {isComposing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] sm:max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Compose Email</h3>
              <button
                onClick={() => setIsComposing(false)}
                className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
              >
                ×
              </button>
            </div>
            
            <div className="p-4 space-y-4 flex-1">
              <input
                type="email"
                placeholder="To"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <textarea
                placeholder="Write your message..."
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>
            
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between space-y-3 sm:space-y-0">
              <button className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200">
                <Paperclip className="w-4 h-4" />
              </button>
              <div className="flex space-x-3">
                <button
                  onClick={() => setIsComposing(false)}
                  className="px-4 py-2 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center">
                  <Send className="w-4 h-4 mr-2" />
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmailsPage;