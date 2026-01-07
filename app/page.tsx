'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PremiumBadge } from '@/components/ui/premium-badge'
import { getUserProfile, getUserProgress } from '@/lib/storage'
import { getGreeting } from '@/lib/utils'
import { getTodayPanchang, festivals } from '@/lib/data'
import { prayers, meditations, mantras } from '@/lib/data'
import { Play, BookOpen, Flame, Clock } from 'lucide-react'
import { format } from 'date-fns'

export default function HomePage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [profile, setProfile] = useState(getUserProfile())
  const [progress, setProgress] = useState(getUserProgress())

  useEffect(() => {
    setMounted(true)
    const userProfile = getUserProfile()
    if (!userProfile?.onboardingCompleted) {
      router.push('/onboarding')
    } else {
      setProfile(userProfile)
      setProgress(getUserProgress())
    }
  }, [router])

  if (!mounted || !profile) {
    return null
  }

  const greeting = getGreeting()
  const panchang = getTodayPanchang()
  const todayDate = format(new Date(), 'EEEE, MMMM d')
  const upcomingFestivals = festivals.filter((f) => f.daysUntil > 0).slice(0, 3)

  const morningPrayer = prayers.find((p) => p.type === 'morning' && !p.isPremium)
  const quickMeditation = meditations.find((m) => m.duration === 5)
  const favoriteMantra = mantras[0]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-cream via-white to-saffron-50">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              {greeting}, {profile.name}
            </h1>
            <p className="text-foreground/70">
              {todayDate} • {panchang.tithi} ({panchang.paksha} Paksha)
            </p>
          </div>

          {/* Today's Practice */}
          <Card className="mb-6 border-2 border-saffron-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🌅</span>
                TODAY&apos;S PRACTICE
              </CardTitle>
              <CardDescription>Begin your day with intention and devotion</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href={`/prayers/${morningPrayer?.id}`}>
                <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-saffron-500 to-saffron-600 text-white hover:from-saffron-600 hover:to-saffron-700 transition-all cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-3 rounded-full">
                      <Play size={24} />
                    </div>
                    <div>
                      <p className="font-semibold">Morning Prayers</p>
                      <p className="text-sm text-white/90">{morningPrayer?.duration} min</p>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm">
                    Start
                  </Button>
                </div>
              </Link>
            </CardContent>
          </Card>

          {/* Daily Verse */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen size={20} />
                DAILY VERSE
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-saffron-50 p-6 rounded-lg border-l-4 border-saffron-500">
                <p className="font-serif text-lg mb-3 italic">
                  &quot;Karmanye vadhikaraste ma phaleshu kadachana&quot;
                </p>
                <p className="text-sm text-foreground/70 mb-2">
                  You have the right to perform your duty, but not to the fruits of your actions.
                </p>
                <p className="text-sm font-medium text-saffron-700">
                  — Bhagavad Gita 2.47
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Your Journey */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>YOUR JOURNEY</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-saffron-50 rounded-lg">
                  <div className="flex items-center justify-center gap-2 text-2xl font-bold text-saffron-600 mb-1">
                    <Flame className="text-orange-500" />
                    {progress.streakDays}
                  </div>
                  <p className="text-sm text-foreground/70">Day Streak</p>
                </div>
                <div className="text-center p-4 bg-saffron-50 rounded-lg">
                  <div className="flex items-center justify-center gap-2 text-2xl font-bold text-saffron-600 mb-1">
                    <Clock />
                    {progress.minutesToday}
                  </div>
                  <p className="text-sm text-foreground/70">Minutes Today</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Continue Practicing */}
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-4">CONTINUE</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href={`/meditation/${quickMeditation?.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl mb-2">🧘</div>
                    <p className="font-medium text-sm mb-1">Om Meditation</p>
                    <p className="text-xs text-foreground/60">5 min</p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/mantras">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl mb-2">📿</div>
                    <p className="font-medium text-sm mb-1">Gayatri Mantra</p>
                    <p className="text-xs text-foreground/60">3 min</p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/prayers">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl mb-2">🌙</div>
                    <p className="font-medium text-sm mb-1">Evening Puja</p>
                    <p className="text-xs text-foreground/60">10 min</p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>

          {/* Upcoming Festivals */}
          {upcomingFestivals.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-xl">🪔</span>
                  UPCOMING FESTIVALS
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingFestivals.map((festival) => (
                    <Link key={festival.id} href="/calendar">
                      <div className="flex items-center justify-between p-3 rounded-lg border border-saffron-100 hover:bg-saffron-50 transition-colors cursor-pointer">
                        <div>
                          <p className="font-medium">{festival.name}</p>
                          <p className="text-sm text-foreground/60">{festival.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-saffron-600">
                            {festival.daysUntil === 1
                              ? 'Tomorrow'
                              : `${festival.daysUntil} days`}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Premium Upgrade CTA (for free users) */}
          {profile.subscriptionTier === 'free' && (
            <Card className="mt-6 bg-gradient-to-r from-gold-500 to-saffron-500 text-white border-none">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 p-2 rounded-full">
                    <PremiumBadge />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">Unlock Your Full Spiritual Journey</h3>
                    <p className="text-sm text-white/90 mb-4">
                      Get unlimited access to 500+ mantras, guided meditations, and sacred texts.
                      Start your 7-day free trial today.
                    </p>
                    <Button variant="secondary" size="sm">
                      Start Free Trial
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </>
  )
}
