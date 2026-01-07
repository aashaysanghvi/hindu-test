# 🙏 Satsang - Hindu Prayer & Meditation App

A beautiful, modern web application designed to help Hindus deepen their spiritual practice through guided prayers, meditation, sacred texts, and daily rituals.

![Next.js](https://img.shields.io/badge/Next.js-16.1-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## ✨ Features

### Core Functionality

- **🌅 Daily Prayers** - Morning and evening prayers with Sanskrit text, transliteration, and English translations
- **🧘 Meditation Library** - Guided meditations organized by type (mantra, breath, visualization, mindfulness)
- **📿 Mantra Library** - 10+ sacred mantras with detailed meanings and significance
- **📅 Hindu Calendar** - Panchang with tithi, nakshatra, and festival dates
- **📊 Progress Tracking** - Streak tracking and session statistics
- **🎯 Personalized Experience** - Onboarding flow to customize content based on experience level and goals

### User Experience

- **Beautiful Design** - Warm, sacred color palette with saffron, gold, and deep red
- **Mobile-First** - Fully responsive design that works great on all devices
- **Freemium Model** - Free tier with premium content for advanced features
- **Local Storage** - User preferences and progress saved locally (no backend required)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hindu-test
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## 📱 App Structure

### Pages

- `/` - Home dashboard with daily practice and upcoming festivals
- `/onboarding` - Multi-step onboarding flow for new users
- `/prayers` - List of morning and evening prayers
- `/prayers/[id]` - Individual prayer detail with timer and text
- `/meditation` - Meditation library organized by type
- `/meditation/[id]` - Guided meditation session
- `/mantras` - Browse mantras by deity, purpose, and difficulty
- `/mantras/[id]` - Detailed mantra view with Sanskrit, transliteration, and meaning
- `/calendar` - Hindu calendar with panchang and festivals

### Key Components

- **Header** - Main navigation with responsive mobile menu
- **Cards** - Reusable card components for content display
- **Premium Badge** - Visual indicator for premium content
- **Button** - Multiple variants (primary, secondary, outline, ghost)

## 🎨 Design System

### Colors

- **Saffron** (#FF9933) - Primary brand color
- **Deep Red** (#8B0000) - Accent color
- **Gold** (#FFD700) - Premium highlights
- **Cream** (#FEF7F0) - Background color
- **Brown** (#8B4513) - Text and borders

### Typography

- System fonts for clean, modern look
- Large, readable text for accessibility
- Sanskrit text in Devanagari script

## 📊 Sample Data

The app includes sample content for demonstration:

- **6 Prayers** - 3 morning, 3 evening (mix of free and premium)
- **8 Meditations** - Various types and durations
- **10 Mantras** - Including Gayatri Mantra, Om, Ganesha Mantra, Hanuman Chalisa, and more
- **12 Festivals** - Major Hindu festivals throughout 2026

## 🔒 Freemium Model

### Free Tier
- 1 morning prayer
- 1 evening prayer
- 2 meditation sessions (5 & 10 min)
- 6 basic mantras
- Full calendar access
- Basic progress tracking

### Premium Tier
- All prayers and meditations
- 500+ mantras (simulated)
- Offline access
- Detailed analytics
- Ad-free experience

## 🛠️ Technology Stack

- **Framework**: Next.js 16.1 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **State Management**: React Hooks + Local Storage

## 📁 Project Structure

```
hindu-test/
├── app/                      # Next.js app directory
│   ├── calendar/            # Hindu calendar page
│   ├── mantras/             # Mantra library and details
│   ├── meditation/          # Meditation library and sessions
│   ├── onboarding/          # User onboarding flow
│   ├── prayers/             # Daily prayers
│   ├── globals.css          # Global styles and theme
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home dashboard
├── components/              # React components
│   ├── layout/             # Layout components (Header)
│   └── ui/                 # Reusable UI components
├── lib/                     # Utility functions and data
│   ├── data/               # Sample content (prayers, mantras, etc.)
│   ├── storage.ts          # Local storage utilities
│   └── utils.ts            # Helper functions
├── types/                   # TypeScript type definitions
└── public/                  # Static assets
```

## 🎯 Future Enhancements

Potential features for future development:

- **Backend Integration** - User authentication and cloud sync
- **Audio Playback** - Actual audio files for prayers and meditations
- **Subscription System** - Stripe integration for premium tier
- **Social Features** - Community sharing and group practices
- **Regional Content** - South Indian, Bengali, Gujarati specific traditions
- **Children's Section** - Kid-friendly stories and activities
- **Push Notifications** - Daily reminders and festival alerts
- **Offline Mode** - Progressive Web App with offline support

## 📝 License

This project is a demonstration application built according to the provided PRD.

## 🙏 Acknowledgments

- Sacred texts and mantras sourced from traditional Hindu scriptures
- Festival dates based on Hindu calendar calculations for 2026
- Design inspired by spiritual aesthetics and modern UX principles

---

Built with ❤️ using Next.js and Tailwind CSS
