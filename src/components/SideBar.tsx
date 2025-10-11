import React from 'react';
import { Users, Phone, Calendar, Settings,  Tags, Mail, X } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection, isMobileOpen, setIsMobileOpen }) => {
  const [profileData] = useLocalStorage('crm-profile', {
    name: 'Ken Gakuru',
    email: 'kengakuru@example.com',
    phone: '+1 (555) 123-4567',
    company: 'Your Company',
    address: '123 Business St, City, State 12345',
    bio: 'Experienced professional helping clients achieve their goals.'
  });

  const navigationItems = [
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'contacts', label: 'Contacts', icon: Phone },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'emails', label: 'Emails', icon: Mail },
    { id: 'tags', label: 'Tags', icon: Tags },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    setIsMobileOpen(false);
  };

  const getInitials = (name: string) => {
    const names = name.trim().split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <>
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      <div className={`fixed lg:relative inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 border-r border-gray-100 dark:border-gray-700 h-screen flex flex-col shadow-xl transform transition-transform duration-300 ease-in-out lg:transform-none ${
        isMobileOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full lg:translate-x-0 lg:shadow-none'
      }`}>
      <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">CRM</h1>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 font-medium">Client Management</p>
            </div>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden p-2 text-gray-400 dark:text-gray-300 hover:text-gray-600 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleSectionChange(item.id)}
                  className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/50 dark:to-indigo-900/50 text-blue-700 dark:text-blue-300 shadow-sm border border-blue-100 dark:border-blue-800'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white hover:shadow-sm'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-md">
            <span className="text-sm font-semibold text-white">{getInitials(profileData.name)}</span>
          </div>
          <div className="ml-3 overflow-hidden">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{profileData.name}</p>
            <p className="text-xs text-gray-600 dark:text-gray-300 truncate">{profileData.email}</p>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Sidebar;