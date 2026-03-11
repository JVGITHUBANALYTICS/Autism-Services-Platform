import type { NavItem, ServiceCategory } from '../types';

export const APP_NAME = 'Autism Enrichment Hub';
export const PLATFORM_TAGLINE = 'Educational Enrichment for Neurodiverse Children';

// Platform takes 12% of each session payment
export const PLATFORM_FEE_PERCENT = 12;

// Compliance disclaimer
export const PLATFORM_DISCLAIMER = '⚠️ Educational Enrichment Only - NOT Therapy. This platform provides educational enrichment and recreational activities for neurodiverse children. We do NOT provide medical services, therapy, behavioral intervention, or licensed professional services.';

export const PARENT_NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'My Requests', path: '/requests', icon: 'ClipboardList' },
  { label: 'Payments', path: '/payments', icon: 'CreditCard' },
  { label: 'Profile', path: '/profile', icon: 'UserCircle' },
  { label: 'Settings', path: '/settings', icon: 'Settings' },
];

export const PROVIDER_NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Find Sessions', path: '/jobs', icon: 'Briefcase' },
  { label: 'My Sessions', path: '/my-jobs', icon: 'Calendar' },
  { label: 'Earnings', path: '/earnings', icon: 'DollarSign' },
  { label: 'Profile', path: '/profile', icon: 'UserCircle' },
  { label: 'Settings', path: '/settings', icon: 'Settings' },
];

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'All Requests', path: '/requests', icon: 'ClipboardList' },
  { label: 'Contracts', path: '/contracts', icon: 'FileText' },
  { label: 'Users', path: '/users', icon: 'Users' },
  { label: 'Payments', path: '/payments', icon: 'CreditCard' },
  { label: 'Settings', path: '/settings', icon: 'Settings' },
];

// Autism enrichment service categories
export const SERVICE_CATEGORIES: {
  value: ServiceCategory;
  label: string;
  icon: string;
  description: string;
  examples: string[];
}[] = [
  {
    value: 'cognitive_academic',
    label: 'Cognitive & Academic',
    icon: 'Brain',
    description: 'Puzzle play, reading practice, math games, STEM activities',
    examples: ['ABC learning', 'Sight words', 'Counting games', 'Pattern recognition', 'Homework help']
  },
  {
    value: 'creative_arts',
    label: 'Creative & Arts',
    icon: 'Palette',
    description: 'Arts, crafts, music, drama, creative expression',
    examples: ['Drawing', 'Painting', 'Clay modeling', 'Lego building', 'Music play', 'Drama']
  },
  {
    value: 'physical_outdoor',
    label: 'Physical & Outdoor',
    icon: 'Activity',
    description: 'Park play, sports, movement activities, outdoor fun',
    examples: ['Running games', 'Obstacle courses', 'Bicycle practice', 'Dance', 'Sports play']
  },
  {
    value: 'social_interaction',
    label: 'Social Play',
    icon: 'Users',
    description: 'Peer interaction, cooperative games, social skills practice',
    examples: ['Playdates', 'Board games', 'Turn-taking', 'Group activities', 'Conversation practice']
  },
  {
    value: 'life_skills',
    label: 'Life Skills',
    icon: 'Home',
    description: 'Daily routines, organization, independence skills',
    examples: ['Routine building', 'Cooking basics', 'Money counting', 'Chore training', 'Organization']
  },
  {
    value: 'executive_function',
    label: 'Executive Function',
    icon: 'Target',
    description: 'Focus, planning, goal-setting, organizational skills',
    examples: ['Planning games', 'Visual schedules', 'Time management', 'Goal setting', 'Focus activities']
  },
  {
    value: 'music_rhythm',
    label: 'Music & Rhythm',
    icon: 'Music',
    description: 'Instruments, singing, movement to music',
    examples: ['Percussion', 'Singing', 'Freeze dance', 'Music games', 'Rhythm activities']
  },
  {
    value: 'sensory_play',
    label: 'Sensory Play',
    icon: 'Sparkles',
    description: 'Tactile activities, movement play (recreational, not therapeutic)',
    examples: ['Play-dough', 'Sand play', 'Water play', 'Bubble play', 'Textured materials']
  },
];

// Prohibited keywords for content moderation
export const PROHIBITED_KEYWORDS = [
  'therapy', 'therapist', 'treatment', 'intervention', 'cure',
  'aba', 'bcba', 'rbt', 'applied behavior analysis',
  'speech pathologist', 'speech therapy', 'language therapy',
  'occupational therapist', 'occupational therapy', 'ot',
  'physical therapist', 'physical therapy', 'pt',
  'psychologist', 'counselor', 'counseling', 'psychotherapy',
  'diagnosis', 'diagnose', 'assess', 'evaluation', 'diagnostic',
  'iep', 'individualized education program', 'special education',
  'behavior plan', 'behavior modification', 'behavioral treatment',
  'clinical', 'medical', 'prescription', 'medication',
  'sensory integration therapy', 'feeding therapy',
];

export const REQUEST_STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  quoted: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  scheduled: 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400',
  in_progress: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
  completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  reviewed: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  paid: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

export const REQUEST_STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  quoted: 'Quotes Received',
  scheduled: 'Scheduled',
  in_progress: 'In Progress',
  completed: 'Completed',
  reviewed: 'Reviewed',
  paid: 'Paid',
  cancelled: 'Cancelled',
};

export const CATEGORY_COLORS: Record<string, string> = {
  cognitive_academic: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  creative_arts: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400',
  physical_outdoor: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  social_interaction: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  life_skills: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  executive_function: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
  music_rhythm: 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/30 dark:text-fuchsia-400',
  sensory_play: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
};

export const USER_STATUS_COLORS: Record<string, string> = {
  active: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  inactive: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  suspended: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

export const ROLE_COLORS: Record<string, string> = {
  admin: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  parent: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  provider: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
};
