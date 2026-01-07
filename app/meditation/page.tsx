'use client'

import { Header } from '@/components/layout/header'
import { Card, CardContent } from '@/components/ui/card'
import { PremiumBadge } from '@/components/ui/premium-badge'
import { meditations } from '@/lib/data'
import { isPremiumUser } from '@/lib/storage'
import { Clock, Lock } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function MeditationPage() {
  const [isPremium, setIsPremium] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setIsPremium(isPremiumUser())
  }, [])

  const groupedMeditations = {
    mantra: meditations.filter((m) => m.type === 'mantra'),
    breath: meditations.filter((m) => m.type === 'breath'),
    visualization: meditations.filter((m) => m.type === 'visualization'),
    mindfulness: meditations.filter((m) => m.type === 'mindfulness'),
  }

  if (!mounted) return null

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-cream to-white">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-saffron-600 to-red-800 bg-clip-text text-transparent">
              Meditation Library
            </h1>
            <p className="text-foreground/70">
              Find peace and clarity through guided meditation practices
            </p>
          </div>

          <div className="space-y-8">
            {Object.entries(groupedMeditations).map(([type, meds]) => {
              if (meds.length === 0) return null
              const typeLabels: Record<string, { title: string; emoji: string }> = {
                mantra: { title: 'Mantra Meditation', emoji: '🕉️' },
                breath: { title: 'Pranayama & Breathwork', emoji: '🌬️' },
                visualization: { title: 'Visualization', emoji: '✨' },
                mindfulness: { title: 'Mindfulness', emoji: '🧘' },
              }

              return (
                <div key={type}>
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-3xl">{typeLabels[type].emoji}</span>
                    {typeLabels[type].title}
                  </h2>
                  <div className="grid gap-4">
                    {meds.map((meditation) => (
                      <Link
                        key={meditation.id}
                        href={`/meditation/${meditation.id}`}
                        className={!isPremium && meditation.isPremium ? 'pointer-events-none' : ''}
                      >
                        <Card className="hover:shadow-lg transition-all">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <h3 className="text-xl font-semibold">{meditation.title}</h3>
                                  {meditation.isPremium && <PremiumBadge />}
                                </div>
                                <p className="text-foreground/70 mb-2">{meditation.description}</p>
                                {meditation.teacher && (
                                  <p className="text-sm text-foreground/60 mb-2">
                                    With {meditation.teacher}
                                  </p>
                                )}
                                <div className="flex items-center gap-2 text-sm text-foreground/60">
                                  <Clock size={16} />
                                  {meditation.duration} minutes
                                </div>
                              </div>
                              {!isPremium && meditation.isPremium && (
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
              )
            })}
          </div>
        </div>
      </main>
    </>
  )
}
