import type { Client, Contact, Event, Tag, Email, Activity } from '../types';


// Generate unique IDs
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Format dates
export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const formatDateTime = (date: Date): string => {
  return date.toISOString();
};

export const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));

  if (diffInDays > 0) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  } else if (diffInHours > 0) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  } else if (diffInMinutes > 0) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
  } else {
    return 'Just now';
  }
};

// Data validation
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
};

// Client operations
export const createClient = (data: Omit<Client, 'id' | 'createdAt' | 'updatedAt' | 'lastContact'>): Client => {
  const now = formatDateTime(new Date());
  return {
    ...data,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
    lastContact: 'Just added'
  };
};

export const updateClient = (client: Client, updates: Partial<Client>): Client => {
  return {
    ...client,
    ...updates,
    updatedAt: formatDateTime(new Date())
  };
};

// Contact operations
export const createContact = (data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Contact => {
  const now = formatDateTime(new Date());
  return {
    ...data,
    id: generateId(),
    createdAt: now,
    updatedAt: now
  };
};

// Event operations
export const createEvent = (data: Omit<Event, 'id' | 'createdAt' | 'updatedAt'>): Event => {
  const now = formatDateTime(new Date());
  return {
    ...data,
    id: generateId(),
    createdAt: now,
    updatedAt: now
  };
};

// Tag operations
export const createTag = (data: Omit<Tag, 'id' | 'createdAt' | 'updatedAt' | 'count'>): Tag => {
  const now = formatDateTime(new Date());
  return {
    ...data,
    id: generateId(),
    count: 0,
    createdAt: now,
    updatedAt: now
  };
};

// Activity operations
export const createActivity = (data: Omit<Activity, 'id' | 'createdAt'>): Activity => {
  return {
    ...data,
    id: generateId(),
    createdAt: formatDateTime(new Date())
  };
};

// Email operations
export const createEmail = (data: Omit<Email, 'id' | 'createdAt'>): Email => {
  return {
    ...data,
    id: generateId(),
    createdAt: formatDateTime(new Date())
  };
};

// Search and filter utilities
export const searchClients = (clients: Client[], searchTerm: string): Client[] => {
  if (!searchTerm.trim()) return clients;
  
  const term = searchTerm.toLowerCase();
  return clients.filter(client =>
    client.name.toLowerCase().includes(term) ||
    client.email.toLowerCase().includes(term) ||
    client.company.toLowerCase().includes(term) ||
    client.tags.some(tag => tag.toLowerCase().includes(term))
  );
};

export const filterClientsByStatus = (clients: Client[], status: string): Client[] => {
  if (status === 'all') return clients;
  return clients.filter(client => client.status === status);
};

export const filterClientsByTag = (clients: Client[], tag: string): Client[] => {
  if (tag === 'all') return clients;
  return clients.filter(client => 
    client.tags.some(clientTag => clientTag.toLowerCase() === tag.toLowerCase())
  );
};