import { UserProfile, UserProgress, SubscriptionTier } from '@/types'

const STORAGE_KEYS = {
  USER_PROFILE: 'satsang_user_profile',
  USER_PROGRESS: 'satsang_user_progress',
}

export function getUserProfile(): UserProfile | null {
  if (typeof window === 'undefined') return null
  const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE)
  return data ? JSON.parse(data) : null
}

export function saveUserProfile(profile: UserProfile): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile))
}

export function getUserProgress(): UserProgress {
  if (typeof window === 'undefined') {
    return {
      streakDays: 0,
      minutesToday: 0,
      totalMinutes: 0,
      completedSessions: 0,
      favoriteItems: [],
    }
  }
  const data = localStorage.getItem(STORAGE_KEYS.USER_PROGRESS)
  return data
    ? JSON.parse(data)
    : {
        streakDays: 0,
        minutesToday: 0,
        totalMinutes: 0,
        completedSessions: 0,
        favoriteItems: [],
      }
}

export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(progress))
}

export function updateProgress(minutesCompleted: number): void {
  const progress = getUserProgress()
  const today = new Date().toDateString()

  // Update minutes
  progress.minutesToday = progress.lastSessionDate === today
    ? progress.minutesToday + minutesCompleted
    : minutesCompleted
  progress.totalMinutes += minutesCompleted
  progress.completedSessions += 1

  // Update streak
  if (progress.lastSessionDate !== today) {
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const wasYesterday = progress.lastSessionDate === yesterday.toDateString()
    progress.streakDays = wasYesterday ? progress.streakDays + 1 : 1
  }

  progress.lastSessionDate = today
  saveUserProgress(progress)
}

export function toggleFavorite(itemId: string): void {
  const progress = getUserProgress()
  const index = progress.favoriteItems.indexOf(itemId)

  if (index > -1) {
    progress.favoriteItems.splice(index, 1)
  } else {
    progress.favoriteItems.push(itemId)
  }

  saveUserProgress(progress)
}

export function isPremiumUser(): boolean {
  const profile = getUserProfile()
  return profile?.subscriptionTier === 'premium'
}
