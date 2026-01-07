'use client'

import { useEffect, useState } from 'react'
import { Header } from '@/components/layout/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { meditations } from '@/lib/data'
import { updateProgress, isPremiumUser } from '@/lib/storage'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { formatTime } from '@/lib/utils'

export default function MeditationDetailPage({ params }: { params: { id: string } }) {
  const [meditation, setMeditation] = useState(meditations.find((m) => m.id === params.id))
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [isPremium, setIsPremium] = useState(false)

  useEffect(() => {
    const m = meditations.find((med) => med.id === params.id)
    setMeditation(m)
    if (m) {
      setTimeLeft(m.duration * 60)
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
    if (meditation) {
      updateProgress(meditation.duration)
    }
  }

  const handlePlayPause = () => {
    if (!isPremium && meditation?.isPremium) {
      return
    }
    setIsPlaying(!isPlaying)
  }

  const handleReset = () => {
    setIsPlaying(false)
    setTimeLeft(meditation ? meditation.duration * 60 : 0)
  }

  if (!meditation) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <p>Meditation not found</p>
        </div>
      </>
    )
  }

  if (!isPremium && meditation.isPremium) {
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
                  Upgrade to Premium to access this meditation and unlock your full spiritual journey.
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
              <CardTitle className="text-3xl">{meditation.title}</CardTitle>
              <p className="text-foreground/70">{meditation.description}</p>
              {meditation.teacher && (
                <p className="text-sm text-foreground/60">Guided by {meditation.teacher}</p>
              )}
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

              {meditation.backgroundSound && (
                <div className="bg-saffron-50 p-6 rounded-lg text-center mb-6">
                  <p className="text-sm text-foreground/70 mb-2">
                    Background sound: {meditation.backgroundSound}
                  </p>
                </div>
              )}

              <div className="bg-gradient-to-br from-cream to-saffron-50 p-6 rounded-lg">
                <h3 className="font-semibold mb-3">Meditation Type</h3>
                <p className="capitalize mb-4">{meditation.type.replace('_', ' ')}</p>
                <p className="text-sm text-foreground/70">
                  {meditation.type === 'mantra' &&
                    'Focus on the sacred sound and let it resonate within your being.'}
                  {meditation.type === 'breath' &&
                    'Pay attention to your breath, the bridge between body and mind.'}
                  {meditation.type === 'visualization' &&
                    'Create a vivid mental image and immerse yourself in its presence.'}
                  {meditation.type === 'mindfulness' &&
                    'Observe your thoughts and sensations without judgment, returning to the present moment.'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
