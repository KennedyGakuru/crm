import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Clock, MapPin, Users } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import AddEventModal from './AddEventModal';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  duration: string;
  type: 'meeting' | 'call' | 'deadline' | 'reminder';
  attendees?: string[];
  location?: string;
  description?: string;
}

const CalendarPage: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  
  const [events, setEvents] = useLocalStorage<Event[]>('crm-events', [
    {
      id: 1,
      title: 'Client Meeting - Sarah Johnson',
      date: '2024-01-15',
      time: '10:00 AM',
      duration: '1 hour',
      type: 'meeting',
      attendees: ['Sarah Johnson', 'Team Lead'],
      location: 'Conference Room A',
      description: 'Discuss project timeline and requirements'
    },
    {
      id: 2,
      title: 'Follow-up Call - Michael Chen',
      date: '2024-01-16',
      time: '2:00 PM',
      duration: '30 minutes',
      type: 'call',
      attendees: ['Michael Chen'],
      description: 'Review design proposals'
    },
    {
      id: 3,
      title: 'Project Deadline - Website Launch',
      date: '2024-01-18',
      time: '11:59 PM',
      duration: 'All day',
      type: 'deadline',
      description: 'Final website deployment'
    },
    {
      id: 4,
      title: 'Quarterly Review',
      date: '2024-01-20',
      time: '9:00 AM',
      duration: '2 hours',
      type: 'meeting',
      attendees: ['All Team Members'],
      location: 'Main Conference Room',
      description: 'Review Q4 performance and plan Q1 goals'
    }
  ]);

  const handleAddEvent = (newEvent: Event) => {
    setEvents([...events, newEvent]);
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'meeting': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'call': return 'bg-green-100 text-green-800 border-green-200';
      case 'deadline': return 'bg-red-100 text-red-800 border-red-200';
      case 'reminder': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(currentDate.getMonth() - 1);
    } else {
      newDate.setMonth(currentDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const getEventsForDate = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(event => event.date === dateStr);
  };

  const upcomingEvents = events
    .filter(event => new Date(event.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  return (
    <div className="flex-1 bg-white">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Calendar</h2>
            <p className="text-sm text-gray-500 mt-1">Manage your schedule and appointments</p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            <span onClick={() => setIsAddEventModalOpen(true)}>New Event</span>
          </button>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigateMonth('prev')}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-semibold text-gray-900">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <button
              onClick={() => navigateMonth('next')}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            {(['month', 'week', 'day'] as const).map((viewType) => (
              <button
                key={viewType}
                onClick={() => setView(viewType)}
                className={`px-3 py-1 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  view === viewType
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {viewType.charAt(0).toUpperCase() + viewType.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex flex-col lg:flex-row">
        <div className="flex-1 p-4 sm:p-6">
          {view === 'month' && (
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="grid grid-cols-7 gap-0 border-b border-gray-200 overflow-x-auto">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="p-2 sm:p-3 text-center text-xs sm:text-sm font-medium text-gray-500 border-r border-gray-200 last:border-r-0 min-w-0">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-0">
                {getDaysInMonth().map((day, index) => (
                  <div
                    key={index}
                    className="min-h-[80px] sm:min-h-[120px] p-1 sm:p-2 border-r border-b border-gray-200 last:border-r-0"
                  >
                    {day && (
                      <>
                        <div className="text-xs sm:text-sm font-medium text-gray-900 mb-1">{day}</div>
                        <div className="space-y-1">
                          {getEventsForDate(day).map((event) => (
                            <div
                              key={event.id}
                              className={`text-xs p-1 rounded border ${getEventTypeColor(event.type)} truncate hidden sm:block`}
                              title={event.title}
                            >
                              {event.title}
                            </div>
                          ))}
                          {getEventsForDate(day).length > 0 && (
                            <div className="sm:hidden w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-gray-200 p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">{event.title}</h4>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getEventTypeColor(event.type)}`}>
                    {event.type}
                  </span>
                </div>
                <div className="space-y-1 text-xs text-gray-500">
                  <div className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {event.time} ({event.duration})
                  </div>
                  {event.location && (
                    <div className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  )}
                  {event.attendees && (
                    <div className="flex items-center">
                      <Users className="w-3 h-3 mr-1" />
                      <span className="truncate">{event.attendees.join(', ')}</span>
                    </div>
                  )}
                </div>
                {event.description && (
                  <p className="text-xs text-gray-600 mt-2">{event.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <AddEventModal
        isOpen={isAddEventModalOpen}
        onClose={() => setIsAddEventModalOpen(false)}
        onAddEvent={handleAddEvent}
      />
    </div>
  );
};

export default CalendarPage;