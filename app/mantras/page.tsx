'use client'

import { Header } from '@/components/layout/header'
import { Card, CardContent } from '@/components/ui/card'
import { PremiumBadge } from '@/components/ui/premium-badge'
import { Badge } from '@/components/ui/badge'
import { mantras } from '@/lib/data'
import { isPremiumUser } from '@/lib/storage'
import { Clock, Lock } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function MantrasPage() {
  const [isPremium, setIsPremium] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [filter, setFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all')

  useEffect(() => {
    setMounted(true)
    setIsPremium(isPremiumUser())
  }, [])

  const filteredMantras =
    filter === 'all' ? mantras : mantras.filter((m) => m.difficulty === filter)

  if (!mounted) return null

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-cream to-white">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-saffron-600 to-red-800 bg-clip-text text-transparent">
              Mantra Library
            </h1>
            <p className="text-foreground/70">
              Sacred mantras for meditation, prayer, and spiritual practice
            </p>
          </div>

          {/* Filter */}
          <div className="mb-6 flex gap-2 flex-wrap">
            {['all', 'beginner', 'intermediate', 'advanced'].map((level) => (
              <button
                key={level}
                onClick={() => setFilter(level as any)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === level
                    ? 'bg-saffron-500 text-white'
                    : 'bg-saffron-50 text-foreground hover:bg-saffron-100'
                }`}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid gap-4">
            {filteredMantras.map((mantra) => (
              <Link
                key={mantra.id}
                href={`/mantras/${mantra.id}`}
                className={!isPremium && mantra.isPremium ? 'pointer-events-none' : ''}
              >
                <Card className="hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <h3 className="text-xl font-semibold">{mantra.title}</h3>
                          {mantra.isPremium && <PremiumBadge />}
                          <Badge>{mantra.difficulty}</Badge>
                        </div>
                        <p className="text-sm text-foreground/60 mb-2">Deity: {mantra.deity}</p>
                        <p className="text-foreground/70 mb-3">{mantra.meaning.substring(0, 120)}...</p>
                        <div className="flex items-center gap-4 text-sm text-foreground/60">
                          <div className="flex items-center gap-1">
                            <Clock size={16} />
                            {mantra.duration} min
                          </div>
                          <div className="flex gap-1 flex-wrap">
                            {mantra.purpose.slice(0, 3).map((purpose) => (
                              <span
                                key={purpose}
                                className="px-2 py-1 bg-saffron-50 rounded text-xs"
                              >
                                {purpose}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      {!isPremium && mantra.isPremium && (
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
      </main>
    </>
  )
}
