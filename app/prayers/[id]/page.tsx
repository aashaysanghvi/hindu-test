'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { prayers } from '@/lib/data'
import { updateProgress, isPremiumUser } from '@/lib/storage'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { formatTime } from '@/lib/utils'

export default function PrayerDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [prayer, setPrayer] = useState(prayers.find((p) => p.id === params.id))
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [isPremium, setIsPremium] = useState(false)

  useEffect(() => {
    const p = prayers.find((pr) => pr.id === params.id)
    setPrayer(p)
    if (p) {
      setTimeLeft(p.duration * 60)
    }
    setIsPremium(isPremiumUser())
  }, [params.id])

  useEffect(() => {
    if (!isPlaying || timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsPlaying(false)
          handleComplete()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isPlaying, timeLeft])

  const handleComplete = () => {
    if (prayer) {
      updateProgress(prayer.duration)
      // Show completion message or redirect
    }
  }

  const handlePlayPause = () => {
    if (!isPremium && prayer?.isPremium) {
      // Show upgrade modal
      return
    }
    setIsPlaying(!isPlaying)
  }

  const handleReset = () => {
    setIsPlaying(false)
    setTimeLeft(prayer ? prayer.duration * 60 : 0)
  }

  if (!prayer) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <p>Prayer not found</p>
        </div>
      </>
    )
  }

  if (!isPremium && prayer.isPremium) {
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
                  Upgrade to Premium to access this prayer and unlock your full spiritual journey.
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
              <CardTitle className="text-3xl">{prayer.title}</CardTitle>
              <p className="text-foreground/70">{prayer.description}</p>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-8">
                <div className="text-6xl font-bold text-saffron-600 mb-4">
                  {formatTime(timeLeft)}
                </div>
                <div className="flex items-center justify-center gap-4">
                  <Button onClick={handlePlayPause} size="lg" className="gap-2">
                    {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                    {isPlaying ? 'Pause' : 'Start'}
                  </Button>
                  <Button onClick={handleReset} variant="outline" size="lg">
                    <RotateCcw size={20} />
                  </Button>
                </div>
              </div>

              {prayer.sanskritText && (
                <div className="space-y-6">
                  <div className="bg-saffron-50 p-6 rounded-lg border-l-4 border-saffron-500">
                    <h3 className="font-semibold mb-3">Sanskrit</h3>
                    <p className="text-lg leading-relaxed">{prayer.sanskritText}</p>
                  </div>

                  {prayer.transliteration && (
                    <div className="bg-cream p-6 rounded-lg border-l-4 border-gold-500">
                      <h3 className="font-semibold mb-3">Transliteration</h3>
                      <p className="italic leading-relaxed">{prayer.transliteration}</p>
                    </div>
                  )}

                  {prayer.translation && (
                    <div className="bg-white p-6 rounded-lg border-l-4 border-brown-400">
                      <h3 className="font-semibold mb-3">Meaning</h3>
                      <p className="leading-relaxed">{prayer.translation}</p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
