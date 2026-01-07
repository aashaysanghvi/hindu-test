import { Festival } from '@/types'
import { differenceInDays } from 'date-fns'

export const festivals: Festival[] = [
  {
    id: 'makar-sankranti-2026',
    name: 'Makar Sankranti',
    date: '2026-01-14',
    description: 'Festival marking the sun\'s transition into Capricorn (Makara)',
    significance: 'Celebrates the harvest season and the beginning of longer days. People fly kites, prepare special sweets like tilgul, and take holy dips in rivers.',
    daysUntil: 0,
  },
  {
    id: 'vasant-panchami-2026',
    name: 'Vasant Panchami',
    date: '2026-02-01',
    description: 'Festival dedicated to Goddess Saraswati and the arrival of spring',
    significance: 'Students worship Goddess Saraswati for knowledge and wisdom. Yellow color is prominently worn and offered.',
    daysUntil: 0,
  },
  {
    id: 'maha-shivaratri-2026',
    name: 'Maha Shivaratri',
    date: '2026-02-26',
    description: 'The great night of Lord Shiva',
    significance: 'Devotees fast and perform nightlong vigil, offering prayers to Lord Shiva. It commemorates the marriage of Shiva and Parvati.',
    daysUntil: 0,
  },
  {
    id: 'holi-2026',
    name: 'Holi',
    date: '2026-03-14',
    description: 'Festival of colors celebrating the victory of good over evil',
    significance: 'Celebrates the arrival of spring and the divine love of Radha and Krishna. People play with colors and share sweets.',
    daysUntil: 0,
  },
  {
    id: 'ram-navami-2026',
    name: 'Ram Navami',
    date: '2026-04-02',
    description: 'Birthday of Lord Rama',
    significance: 'Celebrates the birth of Lord Rama, the seventh avatar of Vishnu. Devotees read Ramayana and visit temples.',
    daysUntil: 0,
  },
  {
    id: 'hanuman-jayanti-2026',
    name: 'Hanuman Jayanti',
    date: '2026-04-08',
    description: 'Birthday of Lord Hanuman',
    significance: 'Devotees recite Hanuman Chalisa, fast, and seek blessings for strength and devotion.',
    daysUntil: 0,
  },
  {
    id: 'akshaya-tritiya-2026',
    name: 'Akshaya Tritiya',
    date: '2026-04-26',
    description: 'Auspicious day for new beginnings',
    significance: 'Considered highly auspicious for starting new ventures, buying gold, and performing charitable acts.',
    daysUntil: 0,
  },
  {
    id: 'janmashtami-2026',
    name: 'Krishna Janmashtami',
    date: '2026-08-14',
    description: 'Birthday of Lord Krishna',
    significance: 'Celebrates the birth of Lord Krishna at midnight. Devotees fast, sing bhajans, and perform Krishna Leela.',
    daysUntil: 0,
  },
  {
    id: 'ganesh-chaturthi-2026',
    name: 'Ganesh Chaturthi',
    date: '2026-08-22',
    description: 'Festival celebrating Lord Ganesha',
    significance: 'Ten-day festival honoring Lord Ganesha. Elaborate clay idols are worshipped at home and in public pandals.',
    daysUntil: 0,
  },
  {
    id: 'navratri-2026',
    name: 'Navratri',
    date: '2026-10-13',
    description: 'Nine nights dedicated to Goddess Durga',
    significance: 'Nine days of worship of the divine feminine in her various forms. Includes fasting, dance (Garba/Dandiya), and spiritual practices.',
    daysUntil: 0,
  },
  {
    id: 'dussehra-2026',
    name: 'Dussehra (Vijayadashami)',
    date: '2026-10-22',
    description: 'Victory of good over evil',
    significance: 'Commemorates Lord Rama\'s victory over Ravana and Goddess Durga\'s victory over Mahishasura. Effigies of Ravana are burned.',
    daysUntil: 0,
  },
  {
    id: 'diwali-2026',
    name: 'Diwali',
    date: '2026-11-11',
    description: 'Festival of lights',
    significance: 'Celebrates the return of Lord Rama to Ayodhya and the victory of light over darkness. Homes are decorated with diyas and rangoli.',
    daysUntil: 0,
  },
]

// Calculate days until each festival
const today = new Date()
festivals.forEach((festival) => {
  const festivalDate = new Date(festival.date)
  festival.daysUntil = Math.max(0, differenceInDays(festivalDate, today))
})

export const tithis = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima/Amavasya'
]

export const nakshatras = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira',
  'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha',
  'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati',
  'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha',
  'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada',
  'Uttara Bhadrapada', 'Revati'
]

export function getTodayPanchang() {
  // In a real app, this would calculate based on astronomical data
  // For demo, returning sample data
  return {
    tithi: 'Ekadashi',
    paksha: 'Shukla',
    nakshatra: 'Pushya',
    yoga: 'Shiva',
    karana: 'Bava',
  }
}
