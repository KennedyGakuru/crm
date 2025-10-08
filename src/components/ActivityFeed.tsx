import React from 'react';
import { Mail, Phone, Calendar, User, Clock, MessageCircle } from 'lucide-react';

interface Activity {
  id: number;
  type: 'email' | 'call' | 'meeting' | 'note' | 'contact_added';
  title: string;
  description: string;
  timestamp: string;
  client: string;
}

const ActivityFeed: React.FC = () => {
  const activities: Activity[] = [
    {
      id: 1,
      type: 'email',
      title: 'Email sent to Sarah Johnson',
      description: 'Project proposal and timeline discussion',
      timestamp: '2 hours ago',
      client: 'Sarah Johnson',
    },
    {
      id: 2,
      type: 'call',
      title: 'Call with Michael Chen',
      description: 'Design review and next steps',
      timestamp: '5 hours ago',
      client: 'Michael Chen',
    },
    {
      id: 3,
      type: 'meeting',
      title: 'Meeting scheduled',
      description: 'Follow-up meeting with Emily Rodriguez',
      timestamp: '1 day ago',
      client: 'Emily Rodriguez',
    },
    {
      id: 4,
      type: 'note',
      title: 'Note added',
      description: 'Client expressed interest in additional services',
      timestamp: '2 days ago',
      client: 'Sarah Johnson',
    },
    {
      id: 5,
      type: 'contact_added',
      title: 'New contact added',
      description: 'David Wilson joined the CRM',
      timestamp: '3 days ago',
      client: 'David Wilson',
    },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'email': return <Mail className="w-4 h-4" />;
      case 'call': return <Phone className="w-4 h-4" />;
      case 'meeting': return <Calendar className="w-4 h-4" />;
      case 'note': return <MessageCircle className="w-4 h-4" />;
      case 'contact_added': return <User className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'email': return 'bg-blue-100 text-blue-600';
      case 'call': return 'bg-green-100 text-green-600';
      case 'meeting': return 'bg-purple-100 text-purple-600';
      case 'note': return 'bg-yellow-100 text-yellow-600';
      case 'contact_added': return 'bg-gray-100 text-gray-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-100 h-screen shadow-sm hidden xl:block">
      <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-white to-gray-50">
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">Recent Activity</h3>
        <p className="text-sm text-gray-600 mt-1 font-medium">Latest interactions and updates</p>
      </div>
      
      <div className="p-4">
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3 p-4 rounded-xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 transition-all duration-200 hover:shadow-sm">
              <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center shadow-sm ${getActivityColor(activity.type)}`}>
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900">{activity.title}</p>
                <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                <div className="flex items-center mt-2">
                  <span className="text-xs text-gray-500 font-medium">{activity.timestamp}</span>
                  <span className="mx-2 text-gray-300">•</span>
                  <span className="text-xs text-gray-600 font-medium">{activity.client}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6">
          <button className="w-full px-4 py-2.5 text-sm font-semibold text-blue-700 border border-blue-200 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 shadow-sm hover:shadow-md">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;