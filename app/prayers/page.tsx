'use client'

import { Header } from '@/components/layout/header'
import { Card, CardContent } from '@/components/ui/card'
import { PremiumBadge } from '@/components/ui/premium-badge'
import { prayers } from '@/lib/data'
import { isPremiumUser } from '@/lib/storage'
import { Clock, Lock } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function PrayersPage() {
  const [isPremium, setIsPremium] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setIsPremium(isPremiumUser())
  }, [])

  const morningPrayers = prayers.filter((p) => p.type === 'morning')
  const eveningPrayers = prayers.filter((p) => p.type === 'evening')

  if (!mounted) return null

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-cream to-white">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-saffron-600 to-red-800 bg-clip-text text-transparent">
              Daily Prayers
            </h1>
            <p className="text-foreground/70">
              Begin and end your day with sacred prayers and devotional practices
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-3xl">🌅</span>
                Morning Prayers
              </h2>
              <div className="grid gap-4">
                {morningPrayers.map((prayer) => (
                  <Link
                    key={prayer.id}
                    href={`/prayers/${prayer.id}`}
                    className={!isPremium && prayer.isPremium ? 'pointer-events-none' : ''}
                  >
                    <Card className="hover:shadow-lg transition-all">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-xl font-semibold">{prayer.title}</h3>
                              {prayer.isPremium && <PremiumBadge />}
                            </div>
                            <p className="text-foreground/70 mb-3">{prayer.description}</p>
                            <div className="flex items-center gap-2 text-sm text-foreground/60">
                              <Clock size={16} />
                              {prayer.duration} minutes
                            </div>
                          </div>
                          {!isPremium && prayer.isPremium && (
                            <div className="ml-4">
                              <Lock className="text-gold-500" size={24} />
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-3xl">🌙</span>
                Evening Prayers
              </h2>
              <div className="grid gap-4">
                {eveningPrayers.map((prayer) => (
                  <Link
                    key={prayer.id}
                    href={`/prayers/${prayer.id}`}
                    className={!isPremium && prayer.isPremium ? 'pointer-events-none' : ''}
                  >
                    <Card className="hover:shadow-lg transition-all">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-xl font-semibold">{prayer.title}</h3>
                              {prayer.isPremium && <PremiumBadge />}
                            </div>
                            <p className="text-foreground/70 mb-3">{prayer.description}</p>
                            <div className="flex items-center gap-2 text-sm text-foreground/60">
                              <Clock size={16} />
                              {prayer.duration} minutes
                            </div>
                          </div>
                          {!isPremium && prayer.isPremium && (
                            <div className="ml-4">
                              <Lock className="text-gold-500" size={24} />
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
