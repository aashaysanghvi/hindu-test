'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { UserLevel, UserGoal } from '@/types'
import { saveUserProfile } from '@/lib/storage'

const deities = [
  { id: 'ganesha', name: 'Ganesha', emoji: '🐘' },
  { id: 'shiva', name: 'Shiva', emoji: '🔱' },
  { id: 'vishnu', name: 'Vishnu', emoji: '🪷' },
  { id: 'lakshmi', name: 'Lakshmi', emoji: '💫' },
  { id: 'durga', name: 'Durga', emoji: '🦁' },
  { id: 'hanuman', name: 'Hanuman', emoji: '🙏' },
  { id: 'saraswati', name: 'Saraswati', emoji: '📚' },
  { id: 'krishna', name: 'Krishna', emoji: '🪈' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [level, setLevel] = useState<UserLevel>('new')
  const [goals, setGoals] = useState<UserGoal[]>([])
  const [deity, setDeity] = useState<string>()

  const handleGoalToggle = (goal: UserGoal) => {
    setGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    )
  }

  const handleComplete = () => {
    saveUserProfile({
      name: name || 'Friend',
      level,
      goals,
      favoriteDeity: deity,
      subscriptionTier: 'free',
      onboardingCompleted: true,
    })
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-saffron-50 to-cream flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="text-6xl mb-4">🙏</div>
          <CardTitle className="text-3xl bg-gradient-to-r from-saffron-600 to-red-800 bg-clip-text text-transparent">
            Welcome to Satsang
          </CardTitle>
          <CardDescription className="text-base">
            Your journey to deeper spiritual practice begins here
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">What should we call you?</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name (optional)"
                  className="w-full px-4 py-3 rounded-lg border border-saffron-200 focus:outline-none focus:ring-2 focus:ring-saffron-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">
                  How familiar are you with Hindu practices?
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'new', label: 'New - Just starting to explore' },
                    { value: 'some_experience', label: 'Some experience - Occasional practice' },
                    { value: 'regular_practitioner', label: 'Regular practitioner - Daily practice' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setLevel(option.value as UserLevel)}
                      className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                        level === option.value
                          ? 'border-saffron-500 bg-saffron-50'
                          : 'border-saffron-100 hover:border-saffron-300'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <Button onClick={() => setStep(2)} className="w-full" size="lg">
                Continue
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">
                  What are you seeking? (Select all that apply)
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'peace_of_mind', label: '🧘 Peace of mind' },
                    { value: 'daily_structure', label: '📅 Daily spiritual structure' },
                    { value: 'learn_faith', label: '📖 Learn about my faith' },
                    { value: 'teach_family', label: '👨‍👩‍👧‍👦 Teach my family' },
                    { value: 'deepen_practice', label: '🕉️ Deepen existing practice' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleGoalToggle(option.value as UserGoal)}
                      className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                        goals.includes(option.value as UserGoal)
                          ? 'border-saffron-500 bg-saffron-50'
                          : 'border-saffron-100 hover:border-saffron-300'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
                  Back
                </Button>
                <Button onClick={() => setStep(3)} className="flex-1" size="lg">
                  Continue
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">
                  Is there a deity you feel drawn to? (Optional)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {deities.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDeity(deity === d.id ? undefined : d.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-center ${
                        deity === d.id
                          ? 'border-saffron-500 bg-saffron-50'
                          : 'border-saffron-100 hover:border-saffron-300'
                      }`}
                    >
                      <div className="text-3xl mb-1">{d.emoji}</div>
                      <div className="text-sm font-medium">{d.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-saffron-50 border border-saffron-200 rounded-lg p-4">
                <p className="text-sm font-medium mb-2">🎁 Start your 7-day Premium trial</p>
                <p className="text-sm text-foreground/70">
                  Get full access to all prayers, meditations, and sacred texts. Cancel anytime.
                </p>
              </div>

              <div className="flex gap-3">
                <Button onClick={() => setStep(2)} variant="outline" className="flex-1">
                  Back
                </Button>
                <Button onClick={handleComplete} className="flex-1" size="lg">
                  Start Your Journey
                </Button>
              </div>
            </div>
          )}

          <div className="flex justify-center gap-2 mt-6">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 w-2 rounded-full transition-all ${
                  s === step ? 'bg-saffron-500 w-8' : 'bg-saffron-200'
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
