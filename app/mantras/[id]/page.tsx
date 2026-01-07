'use client'

import { useEffect, useState } from 'react'
import { Header } from '@/components/layout/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { mantras } from '@/lib/data'
import { isPremiumUser, toggleFavorite, getUserProgress } from '@/lib/storage'
import { Heart } from 'lucide-react'

export default function MantraDetailPage({ params }: { params: { id: string } }) {
  const [mantra, setMantra] = useState(mantras.find((m) => m.id === params.id))
  const [isPremium, setIsPremium] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    const m = mantras.find((mn) => mn.id === params.id)
    setMantra(m)
    setIsPremium(isPremiumUser())
    const progress = getUserProgress()
    setIsFavorite(progress.favoriteItems.includes(params.id))
  }, [params.id])

  const handleToggleFavorite = () => {
    toggleFavorite(params.id)
    setIsFavorite(!isFavorite)
  }

  if (!mantra) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <p>Mantra not found</p>
        </div>
      </>
    )
  }

  if (!isPremium && mantra.isPremium) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-b from-cream to-white">
          <div className="container mx-auto px-4 py-8 max-w-2xl">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="text-6xl mb-4">🔒</div>
                <h2 className="text-2xl font-bold mb-4">Premium Content</h2>
                <p className="text-foreground/70 mb-6">
                  Upgrade to Premium to access this mantra and unlock your full spiritual journey.
                </p>
                <Button size="lg">Upgrade to Premium</Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-cream to-white">
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-3xl mb-2">{mantra.title}</CardTitle>
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <Badge>{mantra.difficulty}</Badge>
                    <span className="text-sm text-foreground/60">Deity: {mantra.deity}</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {mantra.purpose.map((purpose) => (
                      <span
                        key={purpose}
                        className="px-2 py-1 bg-saffron-100 rounded text-sm"
                      >
                        {purpose}
                      </span>
                    ))}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleToggleFavorite}
                  className="ml-2"
                >
                  <Heart
                    size={24}
                    className={isFavorite ? 'fill-red-500 text-red-500' : ''}
                  />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Sanskrit */}
                <div className="bg-saffron-50 p-6 rounded-lg border-l-4 border-saffron-500">
                  <h3 className="font-semibold mb-3 text-saffron-700">Sanskrit (Devanagari)</h3>
                  <p className="text-2xl leading-relaxed mb-4">{mantra.sanskritText}</p>
                </div>

                {/* Transliteration */}
                <div className="bg-cream p-6 rounded-lg border-l-4 border-gold-500">
                  <h3 className="font-semibold mb-3 text-gold-700">Transliteration</h3>
                  <p className="text-xl italic leading-relaxed">{mantra.transliteration}</p>
                </div>

                {/* Meaning */}
                <div className="bg-white p-6 rounded-lg border-l-4 border-brown-400 border">
                  <h3 className="font-semibold mb-3 text-brown-600">Meaning</h3>
                  <p className="leading-relaxed">{mantra.meaning}</p>
                </div>

                {/* Significance */}
                <div className="bg-gradient-to-br from-saffron-50 to-gold-50 p-6 rounded-lg">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <span className="text-xl">✨</span>
                    Significance & Usage
                  </h3>
                  <p className="leading-relaxed text-foreground/80">{mantra.significance}</p>
                </div>

                {/* Audio Player Placeholder */}
                <div className="bg-saffron-100 p-6 rounded-lg text-center">
                  <p className="text-sm text-foreground/70 mb-4">
                    Recommended duration: {mantra.duration} minutes
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <Button size="lg">Play Audio</Button>
                    <Button variant="outline" size="lg">
                      Practice Mode
                    </Button>
                  </div>
                  <p className="text-xs text-foreground/60 mt-3">
                    Chant 108 times for maximum benefit
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
