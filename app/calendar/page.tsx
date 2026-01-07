'use client'

import { Header } from '@/components/layout/header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { festivals, getTodayPanchang } from '@/lib/data'
import { Calendar as CalendarIcon } from 'lucide-react'
import { format } from 'date-fns'

export default function CalendarPage() {
  const panchang = getTodayPanchang()
  const today = new Date()
  const sortedFestivals = [...festivals].sort((a, b) => a.daysUntil - b.daysUntil)
  const upcomingFestivals = sortedFestivals.filter((f) => f.daysUntil >= 0)
  const pastFestivals = sortedFestivals.filter((f) => f.daysUntil < 0).reverse()

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-cream to-white">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-saffron-600 to-red-800 bg-clip-text text-transparent">
              Hindu Calendar
            </h1>
            <p className="text-foreground/70">
              Festival dates, panchang, and auspicious timings
            </p>
          </div>

          {/* Today's Panchang */}
          <Card className="mb-8 border-2 border-saffron-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon size={24} />
                Today&apos;s Panchang
              </CardTitle>
              <CardDescription>{format(today, 'EEEE, MMMM d, yyyy')}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="p-4 bg-saffron-50 rounded-lg">
                  <p className="text-sm text-foreground/60 mb-1">Tithi</p>
                  <p className="font-semibold text-lg">{panchang.tithi}</p>
                </div>
                <div className="p-4 bg-saffron-50 rounded-lg">
                  <p className="text-sm text-foreground/60 mb-1">Paksha</p>
                  <p className="font-semibold text-lg">{panchang.paksha}</p>
                </div>
                <div className="p-4 bg-saffron-50 rounded-lg">
                  <p className="text-sm text-foreground/60 mb-1">Nakshatra</p>
                  <p className="font-semibold text-lg">{panchang.nakshatra}</p>
                </div>
                <div className="p-4 bg-saffron-50 rounded-lg">
                  <p className="text-sm text-foreground/60 mb-1">Yoga</p>
                  <p className="font-semibold text-lg">{panchang.yoga}</p>
                </div>
                <div className="p-4 bg-saffron-50 rounded-lg">
                  <p className="text-sm text-foreground/60 mb-1">Karana</p>
                  <p className="font-semibold text-lg">{panchang.karana}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Festivals */}
          {upcomingFestivals.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-3xl">🪔</span>
                Upcoming Festivals
              </h2>
              <div className="space-y-4">
                {upcomingFestivals.map((festival) => (
                  <Card key={festival.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-1">{festival.name}</h3>
                          <p className="text-sm text-foreground/60">
                            {format(new Date(festival.date), 'MMMM d, yyyy')}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="bg-saffron-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                            {festival.daysUntil === 0
                              ? 'Today'
                              : festival.daysUntil === 1
                              ? 'Tomorrow'
                              : `${festival.daysUntil} days`}
                          </div>
                        </div>
                      </div>
                      <p className="text-foreground/70 mb-2">{festival.description}</p>
                      <div className="bg-saffron-50 p-4 rounded-lg">
                        <p className="text-sm font-medium mb-1">Significance:</p>
                        <p className="text-sm text-foreground/70">{festival.significance}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Past Festivals */}
          {pastFestivals.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4 text-foreground/60">Past Festivals</h2>
              <div className="space-y-3">
                {pastFestivals.slice(0, 5).map((festival) => (
                  <Card key={festival.id} className="opacity-75">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{festival.name}</h3>
                          <p className="text-sm text-foreground/60">
                            {format(new Date(festival.date), 'MMMM d, yyyy')}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
