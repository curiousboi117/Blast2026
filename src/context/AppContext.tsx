import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  EventItem,
  WorkshopItem,
  Registration,
  UserProfile,
  NotificationItem,
  Announcement,
  Sponsor,
  FAQItem,
  ScheduleSlot
} from '../types';
import {
  INITIAL_EVENTS,
  INITIAL_WORKSHOPS,
  INITIAL_SCHEDULE,
  SPONSORS,
  FAQS,
  ANNOUNCEMENTS
} from '../data/mockData';

export type AppView =
  | 'home'
  | 'about'
  | 'events'
  | 'technical'
  | 'non-technical'
  | 'gaming'
  | 'workshops'
  | 'schedule'
  | 'registration'
  | 'dashboard'
  | 'faq'
  | 'sponsors'
  | 'contact'
  | 'login'
  | 'legal'
  | 'admin'
  | '404';

interface AppContextType {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  user: UserProfile | null;
  loginAsStudent: (email: string, name?: string) => void;
  loginWithGoogle: (accountInfo?: { fullName?: string; email?: string; avatarUrl?: string }) => void;
  loginWithEmail: (email: string, password?: string) => boolean;
  registerWithEmail: (details: {
    fullName: string;
    email: string;
    phone?: string;
    college?: string;
    department?: string;
    yearOfStudy?: string;
    registerNumber?: string;
  }) => void;
  loginAsAdmin: () => void;
  logout: () => void;
  
  events: EventItem[];
  workshops: WorkshopItem[];
  sponsors: Sponsor[];
  faqs: FAQItem[];
  schedule: ScheduleSlot[];
  announcements: Announcement[];
  
  bookmarkedIds: string[];
  toggleBookmark: (eventId: string) => void;
  
  registrations: Registration[];
  addRegistration: (newReg: Omit<Registration, 'id' | 'registeredAt' | 'status' | 'checkInStatus'>) => Registration;
  
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  
  // Search & Modals
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  
  // Quick registration drawer trigger
  registrationTargetEventId?: string;
  openRegistrationWithEvent: (eventId?: string) => void;
  isRegistrationModalOpen: boolean;
  setIsRegistrationModalOpen: (open: boolean) => void;
  
  // Active Ticket Pass preview modal
  activePassRegistration?: Registration | null;
  setActivePassRegistration: (reg: Registration | null) => void;
  
  // Toast notifications
  toastMessage: string | null;
  showToast: (msg: string) => void;
  
  // Admin handlers
  addEvent: (event: EventItem) => void;
  updateEvent: (event: EventItem) => void;
  deleteEvent: (id: string) => void;
  addAnnouncement: (announcement: Announcement) => void;
  toggleCheckIn: (registrationId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const SAMPLE_INITIAL_REGISTRATIONS: Registration[] = [
  {
    id: 'BLAST-2026-REG-8812',
    registeredAt: '2026-07-30 14:20',
    registrationType: 'Team',
    primaryParticipant: {
      fullName: 'Siddharth V',
      email: 'siddharth@student.rvsit.ac.in',
      phone: '+91 98765 43210',
      college: 'RVS Institute of Technology',
      department: 'Artificial Intelligence & Data Science',
      yearOfStudy: '3rd Year',
      registerNumber: '921323104052'
    },
    teamName: 'CyberKnights',
    teamMembers: [
      { fullName: 'Ananya S', email: 'ananya@gmail.com', phone: '+91 98765 11223', registerNumber: '921323104005' },
      { fullName: 'Kiran Kumar', email: 'kiran@gmail.com', phone: '+91 98765 22334', registerNumber: '921323104021' }
    ],
    selectedEvents: ['tech-1', 'game-1'],
    selectedWorkshops: ['ws-1'],
    status: 'Confirmed',
    checkInStatus: true
  }
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentView, setCurrentViewRaw] = useState<AppView>('home');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  
  const [user, setUser] = useState<UserProfile | null>(() => {
    return {
      id: 'usr-101',
      fullName: 'Alex Parker',
      email: 'alex.parker@student.rvsit.ac.in',
      phone: '+91 98765 00000',
      college: 'RVS Institute of Technology',
      department: 'Artificial Intelligence & Data Science',
      yearOfStudy: '3rd Year',
      registerNumber: '921323104088',
      role: 'student',
      bookmarkedEvents: ['tech-1', 'game-2', 'ws-1'],
      registeredPassId: 'BLAST-2026-REG-8812'
    };
  });

  const [events, setEvents] = useState<EventItem[]>(() => {
    const saved = localStorage.getItem('blast_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [workshops, setWorkshops] = useState<WorkshopItem[]>(INITIAL_WORKSHOPS);
  const [sponsors] = useState<Sponsor[]>(SPONSORS);
  const [faqs] = useState<FAQItem[]>(FAQS);
  const [schedule] = useState<ScheduleSlot[]>(INITIAL_SCHEDULE);
  const [announcements, setAnnouncements] = useState<Announcement[]>(ANNOUNCEMENTS);

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['tech-1', 'game-2', 'ws-1']);

  const [registrations, setRegistrations] = useState<Registration[]>(() => {
    const saved = localStorage.getItem('blast_registrations');
    return saved ? JSON.parse(saved) : SAMPLE_INITIAL_REGISTRATIONS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      title: 'Pass Issued!',
      message: 'Your BLAST 2026 Registration Pass BLAST-2026-REG-8812 is ready.',
      timestamp: '2 hours ago',
      type: 'ticket',
      isRead: false
    },
    {
      id: 'notif-2',
      title: 'Keynote Confirmed',
      message: 'Dr. Arjun Dev will be speaking on Generative Workflows on Day 1.',
      timestamp: '5 hours ago',
      type: 'announcement',
      isRead: true
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [registrationTargetEventId, setRegistrationTargetEventId] = useState<string | undefined>(undefined);
  
  const [activePassRegistration, setActivePassRegistration] = useState<Registration | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('blast_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('blast_registrations', JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  }, [theme]);

  const setCurrentView = (view: AppView) => {
    setCurrentViewRaw(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const toggleBookmark = (eventId: string) => {
    setBookmarkedIds(prev => {
      const exists = prev.includes(eventId);
      const updated = exists ? prev.filter(id => id !== eventId) : [...prev, eventId];
      showToast(exists ? 'Removed from bookmarks' : 'Added to bookmarks!');
      return updated;
    });
  };

  const openRegistrationWithEvent = (eventId?: string) => {
    setRegistrationTargetEventId(eventId);
    setIsRegistrationModalOpen(true);
  };

  const addRegistration = (
    newReg: Omit<Registration, 'id' | 'registeredAt' | 'status' | 'checkInStatus'>
  ): Registration => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const regId = `BLAST-2026-REG-${randomCode}`;
    
    const fullRegistration: Registration = {
      ...newReg,
      id: regId,
      registeredAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Confirmed',
      checkInStatus: false
    };

    setRegistrations(prev => [fullRegistration, ...prev]);

    // Update seat counts
    if (newReg.selectedEvents.length > 0) {
      setEvents(prev =>
        prev.map(ev =>
          newReg.selectedEvents.includes(ev.id)
            ? { ...ev, seatsBooked: Math.min(ev.seatsTotal, ev.seatsBooked + 1) }
            : ev
        )
      );
    }

    if (newReg.selectedWorkshops.length > 0) {
      setWorkshops(prev =>
        prev.map(ws =>
          newReg.selectedWorkshops.includes(ws.id)
            ? { ...ws, seatsBooked: Math.min(ws.seatsTotal, ws.seatsBooked + 1) }
            : ws
        )
      );
    }

    // Update user state if logged in
    if (user) {
      setUser({
        ...user,
        registeredPassId: regId
      });
    }

    // Add notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Registration Successful!',
        message: `Your BLAST 2026 registration pass (${regId}) is generated.`,
        timestamp: 'Just now',
        type: 'ticket',
        isRead: false
      },
      ...prev
    ]);

    showToast(`Registration Successful! Pass ID: ${regId}`);
    return fullRegistration;
  };

  const loginAsStudent = (email: string, name?: string) => {
    setUser({
      id: `usr-${Date.now()}`,
      fullName: name || 'Student Participant',
      email: email,
      phone: '+91 98765 12345',
      college: 'RVS Institute of Technology',
      department: 'Artificial Intelligence & Data Science',
      yearOfStudy: '3rd Year',
      registerNumber: '921323104999',
      role: 'student',
      bookmarkedEvents: bookmarkedIds,
      registeredPassId: registrations[0]?.id
    });
    showToast(`Welcome back, ${name || 'Participant'}!`);
  };

  const loginWithGoogle = (accountInfo?: { fullName?: string; email?: string; avatarUrl?: string }) => {
    const fullName = accountInfo?.fullName || 'Udayasurya R';
    const email = accountInfo?.email || 'udayasuryaofficial@gmail.com';
    const avatarUrl = accountInfo?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';

    const newUserProfile: UserProfile = {
      id: `google-usr-${Date.now()}`,
      fullName,
      email,
      phone: '+91 98765 43210',
      college: 'RVS Institute of Technology',
      department: 'Artificial Intelligence & Data Science',
      yearOfStudy: '3rd Year',
      registerNumber: '921323104088',
      avatarUrl,
      role: 'student',
      bookmarkedEvents: bookmarkedIds,
      registeredPassId: registrations[0]?.id
    };

    setUser(newUserProfile);
    showToast(`Signed in with Google as ${fullName}`);
  };

  const loginWithEmail = (email: string, password?: string) => {
    const newUserProfile: UserProfile = {
      id: `usr-email-${Date.now()}`,
      fullName: email.split('@')[0].replace('.', ' ').toUpperCase(),
      email: email,
      phone: '+91 98765 99887',
      college: 'RVS Institute of Technology',
      department: 'Artificial Intelligence & Machine Learning',
      yearOfStudy: '3rd Year',
      registerNumber: '921323105012',
      role: 'student',
      bookmarkedEvents: bookmarkedIds,
      registeredPassId: registrations[0]?.id
    };

    setUser(newUserProfile);
    showToast(`Signed in successfully as ${newUserProfile.fullName}`);
    return true;
  };

  const registerWithEmail = (details: {
    fullName: string;
    email: string;
    phone?: string;
    college?: string;
    department?: string;
    yearOfStudy?: string;
    registerNumber?: string;
  }) => {
    const newUserProfile: UserProfile = {
      id: `usr-reg-${Date.now()}`,
      fullName: details.fullName,
      email: details.email,
      phone: details.phone || '+91 98765 00000',
      college: details.college || 'RVS Institute of Technology',
      department: details.department || 'Artificial Intelligence & Data Science',
      yearOfStudy: details.yearOfStudy || '1st Year',
      registerNumber: details.registerNumber || `921323${Math.floor(100000 + Math.random() * 900000)}`,
      role: 'student',
      bookmarkedEvents: bookmarkedIds,
      registeredPassId: registrations[0]?.id
    };

    setUser(newUserProfile);
    showToast(`Account created! Welcome to BLAST 2026, ${details.fullName}`);
  };

  const loginAsAdmin = () => {
    setUser({
      id: 'admin-001',
      fullName: 'RVSIT Symposium Convenor',
      email: 'admin@blast2026.rvsit.ac.in',
      phone: '+91 99999 88888',
      college: 'RVS Institute of Technology',
      department: 'AI & DS / AI & ML',
      yearOfStudy: 'Faculty',
      registerNumber: 'FAC-2026-01',
      role: 'admin',
      bookmarkedEvents: []
    });
    setCurrentView('admin');
    showToast('Admin Dashboard Access Granted!');
  };

  const logout = () => {
    setUser(null);
    setCurrentView('home');
    showToast('Logged out successfully');
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const addEvent = (newEvent: EventItem) => {
    setEvents(prev => [newEvent, ...prev]);
    showToast(`Event "${newEvent.title}" created successfully!`);
  };

  const updateEvent = (updated: EventItem) => {
    setEvents(prev => prev.map(ev => (ev.id === updated.id ? updated : ev)));
    showToast(`Event "${updated.title}" updated!`);
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(ev => ev.id !== id));
    showToast('Event deleted.');
  };

  const addAnnouncement = (ann: Announcement) => {
    setAnnouncements(prev => [ann, ...prev]);
    showToast('New announcement published!');
  };

  const toggleCheckIn = (regId: string) => {
    setRegistrations(prev =>
      prev.map(r => (r.id === regId ? { ...r, checkInStatus: !r.checkInStatus } : r))
    );
    showToast('Check-in status updated.');
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        theme,
        toggleTheme,
        user,
        loginAsStudent,
        loginWithGoogle,
        loginWithEmail,
        registerWithEmail,
        loginAsAdmin,
        logout,
        events,
        workshops,
        sponsors,
        faqs,
        schedule,
        announcements,
        bookmarkedIds,
        toggleBookmark,
        registrations,
        addRegistration,
        notifications,
        markNotificationRead,
        searchQuery,
        setSearchQuery,
        isSearchOpen,
        setIsSearchOpen,
        registrationTargetEventId,
        openRegistrationWithEvent,
        isRegistrationModalOpen,
        setIsRegistrationModalOpen,
        activePassRegistration,
        setActivePassRegistration,
        toastMessage,
        showToast,
        addEvent,
        updateEvent,
        deleteEvent,
        addAnnouncement,
        toggleCheckIn
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
