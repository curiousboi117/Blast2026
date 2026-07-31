export type EventCategory = 'Technical' | 'Non Technical' | 'Gaming' | 'Workshop';

export type EventDifficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  type: 'Individual' | 'Team' | 'Both';
  minTeamSize?: number;
  maxTeamSize?: number;
  description: string;
  shortDescription: string;
  poster: string;
  date: string; // e.g. '28th Aug 2026'
  time: string; // e.g. '09:30 AM - 12:30 PM'
  venue: string; // e.g. 'Lab 4, AI Block'
  prizePool: string; // e.g. '₹15,000'
  firstPrize?: string;
  secondPrize?: string;
  thirdPrize?: string;
  registrationFee: string; // e.g. '₹150' or 'Free'
  seatsTotal: number;
  seatsBooked: number;
  difficulty: EventDifficulty;
  coordinatorName: string;
  coordinatorPhone: string;
  coordinatorEmail: string;
  facultyIncharge?: string;
  rules: string[];
  rounds?: string[];
  prerequisites?: string[];
  department: 'Artificial Intelligence & Data Science' | 'Artificial Intelligence & Machine Learning' | 'Both';
  association: 'Nexaura' | 'Zynex' | 'Joint';
  isFeatured?: boolean;
}

export interface WorkshopItem {
  id: string;
  title: string;
  description: string;
  poster: string;
  date: string;
  time: string;
  venue: string;
  speakerName: string;
  speakerRole: string;
  speakerCompany: string;
  speakerImage: string;
  fee: string;
  seatsTotal: number;
  seatsBooked: number;
  highlights: string[];
  certificateIncluded: boolean;
  prerequisites: string[];
}

export interface Registration {
  id: string; // e.g. 'BLAST-2026-REG-9482'
  registeredAt: string;
  registrationType: 'Individual' | 'Team';
  primaryParticipant: {
    fullName: string;
    email: string;
    phone: string;
    college: string;
    department: string;
    yearOfStudy: string;
    registerNumber: string;
  };
  teamName?: string;
  teamMembers?: Array<{
    fullName: string;
    email: string;
    phone: string;
    registerNumber: string;
  }>;
  selectedEvents: string[]; // event IDs
  selectedWorkshops: string[]; // workshop IDs
  status: 'Confirmed' | 'Waitlisted' | 'Attended';
  checkInStatus: boolean;
  qrCodeUrl?: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  yearOfStudy: string;
  registerNumber: string;
  avatarUrl?: string;
  role: 'student' | 'admin';
  bookmarkedEvents: string[];
  registeredPassId?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'announcement' | 'event_update' | 'ticket' | 'general';
  isRead: boolean;
  actionUrl?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Urgent' | 'General' | 'Results' | 'Schedule';
  isImportant?: boolean;
}

export interface Sponsor {
  id: string;
  name: string;
  category: 'Title Sponsor' | 'Platinum' | 'Gold' | 'Silver' | 'Tech Partner' | 'Media Partner';
  logo: string;
  description: string;
  website: string;
}

export interface FAQItem {
  id: string;
  category: 'General' | 'Events' | 'Registration' | 'Venue & Accomodation' | 'Certificates';
  question: string;
  answer: string;
}

export interface ScheduleSlot {
  id: string;
  day: 'Day 1 (28th Aug)' | 'Day 2 (29th Aug)';
  time: string;
  title: string;
  eventOrWorkshopId?: string;
  type: 'Keynote' | 'Technical' | 'Non Technical' | 'Gaming' | 'Workshop' | 'Break' | 'Cultural';
  venue: string;
  description: string;
}
