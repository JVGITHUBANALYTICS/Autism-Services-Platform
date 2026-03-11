// User roles for autism enrichment platform
export type UserRole = 'parent' | 'provider' | 'admin';
export type UserStatus = 'active' | 'pending_verification' | 'inactive' | 'suspended';

// Autism enrichment service categories
export type ServiceCategory =
  | 'cognitive_academic'      // Cognitive & Academic Enrichment
  | 'creative_arts'           // Creative & Expressive Activities
  | 'physical_outdoor'        // Physical & Outdoor Enrichment
  | 'social_interaction'      // Social & Peer Interaction
  | 'life_skills'             // Life Skills & Daily Routine Support
  | 'executive_function'      // Executive Function & Soft Skills
  | 'music_rhythm'            // Music & Rhythm Play
  | 'sensory_play';           // Sensory Play (non-therapeutic)

// Session request status flow
export type RequestStatus =
  | 'pending'                 // Parent posted, no quotes yet
  | 'quoted'                  // Providers submitted quotes
  | 'scheduled'               // Parent accepted quote, session scheduled
  | 'in_progress'             // Session in progress
  | 'completed'               // Session completed
  | 'reviewed'                // Parent reviewed session
  | 'paid'                    // Payment processed
  | 'cancelled';              // Cancelled by parent or provider

// Session location types
export type SessionLocation = 'home' | 'park' | 'library' | 'provider_space' | 'virtual';

// Session duration options
export type SessionDuration = '30min' | '1hour' | '90min' | '2hours';

// Child engagement level
export type EngagementLevel = 'low' | 'moderate' | 'high' | 'excellent';

// Background check status
export type BackgroundCheckStatus = 'pending' | 'approved' | 'rejected' | 'expired';

export interface CommunicationPreferences {
  email: boolean;
  sms: boolean;
  phoneCalls: boolean;
  consentTimestamp: string;
  consentMethod: 'registration' | 'settings' | 'admin';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar?: string;
  phone?: string;
  address?: string;
  specialties?: ServiceCategory[];
  communicationPreferences?: CommunicationPreferences;
  joinedAt: string;
  lastLogin: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  communicationPreferences?: CommunicationPreferences;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'parent' | 'provider';
  phone?: string;
  communicationPreferences?: CommunicationPreferences;
  // Parent-specific fields
  childrenCount?: number;
  preferredCategories?: ServiceCategory[];
  disclaimerAccepted?: boolean;
  // Provider-specific fields
  specialties?: ServiceCategory[];
  experience?: string;
  backgroundCheckConsent?: boolean;
  complianceAgreementAccepted?: boolean;
}

export interface Quote {
  id: string;
  providerId: string;
  providerName: string;
  providerRating: number;
  amount: number;
  sessionPlan: string;              // What will be done during session
  suppliesNeeded?: string;          // Materials provider will bring
  proposedDateTime: string;         // Proposed date and time
  notes?: string;                   // Additional notes
  submittedAt: string;
}

// Session summary (replaces Evidence)
export interface SessionSummary {
  activitiesCompleted: string[];
  childEngagement: EngagementLevel;
  notes: string;                    // Provider notes (NOT clinical notes)
  photos?: string[];                // Session photos (with parent permission)
  nextSessionSuggestions?: string;
  submittedAt: string;
}

export interface Payment {
  method: string;
  paidAt: string;
  transactionId: string;
  amount: number;
  platformFee: number;
  providerPayout: number;
}

export interface Review {
  rating: number;
  comment: string;
  submittedAt: string;
  submittedBy: string;
}

// Session request (formerly ServiceRequest)
export interface SessionRequest {
  id: string;
  title: string;
  titleKey?: string;
  description: string;
  descriptionKey?: string;
  category: ServiceCategory;

  // Parent information
  parentId: string;
  parentName: string;

  // Child information
  childAge: number;
  childPreferences?: string;        // Child's interests/preferences
  specialAccommodations?: string;   // Any special needs or accommodations

  // Provider information (once scheduled)
  providerId?: string;
  providerName?: string;

  // Session details
  status: RequestStatus;
  estimatedAmount: number;
  finalAmount?: number;
  sessionLocation: SessionLocation;
  address?: string;                 // If in-home or specific location
  sessionDuration: SessionDuration;
  preferredDates: string[];         // Array of preferred date/times
  scheduledDateTime?: string;       // Final scheduled date/time

  // Metadata
  createdAt: string;
  updatedAt: string;

  // Session workflow
  quotes?: Quote[];
  approvedQuoteId?: string;
  sessionSummary?: SessionSummary;
  payment?: Payment;
  review?: Review;

  // Safety
  checkInTime?: string;
  checkOutTime?: string;
}

// Keep ServiceRequest as alias for backward compatibility during migration
export type ServiceRequest = SessionRequest;

export interface StatCard {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  target: string;
  targetKey?: string;
  timestamp: string;
  avatar?: string;
  roles?: UserRole[];
}

export interface ChartDataPoint {
  name: string;
  payments: number;
  requests: number;
  fees?: number;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

export interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export type Language = 'en' | 'es';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<AuthUser>) => void;
}

// Provider-specific interface (extends User)
export interface Provider extends User {
  role: 'provider';
  specialties: ServiceCategory[];
  experience?: string;
  backgroundCheckStatus: BackgroundCheckStatus;
  backgroundCheckDate?: string;
  backgroundCheckExpiration?: string;
  cprCertified: boolean;
  cprExpirationDate?: string;
  liabilityInsurance: boolean;
  insuranceExpirationDate?: string;
  complianceAgreementSigned: boolean;
  complianceAgreementDate?: string;
  complianceAgreementExpiration?: string;
  identityVerified: boolean;
  identityVerifiedDate?: string;
  identityVerifiedExpiration?: string;
  sexOffenderCheckStatus: BackgroundCheckStatus;
  sexOffenderCheckDate?: string;
  sexOffenderCheckExpiration?: string;
  childAbuseTrainingCompleted: boolean;
  childAbuseTrainingDate?: string;
  childAbuseTrainingExpiration?: string;
  // Continuing education — 20 hours required annually
  continuingEducationHours: number;
  continuingEducationRequired: number;
  continuingEducationPeriodEnd?: string;
  sessionCount: number;
  averageRating: number;
  isVerified: boolean;
}

// Child condition types
export type ChildCondition =
  | 'autism_spectrum'
  | 'adhd'
  | 'learning_disability'
  | 'speech_language_delay'
  | 'sensory_processing'
  | 'down_syndrome'
  | 'developmental_delay';

export interface Child {
  id: string;
  name: string;
  age: number;
  dateOfBirth?: string;
  conditions: ChildCondition[];
  notes?: string;
}

// Payment method on file
export type CardBrand = 'visa' | 'mastercard' | 'amex' | 'discover';

export interface PaymentMethodOnFile {
  cardBrand: CardBrand;
  last4: string;
  expirationMonth: number;
  expirationYear: number;
  cardholderName: string;
  isDefault: boolean;
  addedAt: string;
}

// Parent-specific interface (extends User)
export interface Parent extends User {
  role: 'parent';
  children?: Child[];
  paymentMethods?: PaymentMethodOnFile[];
  childrenCount?: number;
  childrenAges?: number[];
  preferredCategories?: ServiceCategory[];
  platformDisclaimerAccepted: boolean;
  disclaimerAcceptedDate?: string;
}

// Content moderation result
export interface ContentValidationResult {
  isValid: boolean;
  flaggedWords: string[];
  suggestions: string[];
  severity: 'none' | 'warning' | 'violation';
}
