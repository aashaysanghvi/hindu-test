export type SubscriptionTier = 'free' | 'premium'

export type UserLevel = 'new' | 'some_experience' | 'regular_practitioner'

export type UserGoal =
  | 'peace_of_mind'
  | 'daily_structure'
  | 'learn_faith'
  | 'teach_family'
  | 'deepen_practice'

export interface Prayer {
  id: string
  title: string
  type: 'morning' | 'evening'
  duration: number // in minutes
  description: string
  isPremium: boolean
  sanskritText?: string
  transliteration?: string
  translation?: string
  audioUrl?: string
}

export interface Meditation {
  id: string
  title: string
  type: 'mantra' | 'breath' | 'visualization' | 'mindfulness'
  duration: number // in minutes
  description: string
  teacher?: string
  isPremium: boolean
  backgroundSound?: string
  audioUrl?: string
}

export interface Mantra {
  id: string
  title: string
  deity: string
  purpose: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration: number // in minutes
  sanskritText: string
  transliteration: string
  meaning: string
  significance: string
  isPremium: boolean
  audioUrl?: string
}

export interface Festival {
  id: string
  name: string
  date: string
  description: string
  significance: string
  daysUntil: number
}

export interface CalendarDay {
  date: Date
  tithi: string
  nakshatra: string
  festivals: Festival[]
  isAuspicious: boolean
}

export interface UserProfile {
  name: string
  level: UserLevel
  goals: UserGoal[]
  favoriteDeity?: string
  reminderTime?: string
  subscriptionTier: SubscriptionTier
  onboardingCompleted: boolean
}

export interface UserProgress {
  streakDays: number
  minutesToday: number
  totalMinutes: number
  completedSessions: number
  lastSessionDate?: string
  favoriteItems: string[]
}
