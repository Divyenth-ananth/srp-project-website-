'use client'

import { useState, useEffect } from 'react'
import { Search, Share2, Globe } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Loading from './loading'

const categories = [
  {
    id: 'emergency',
    title_en: 'Emergency',
    title_ta: 'அவசரநிலை',
    description_en: 'Quick dial emergency services',
    description_ta: 'அவசரகால சேவைகளை விரைவில் அழைக்கவும்',
    color: 'bg-red-600 hover:bg-red-700',
    icon: '🚨'
  },
  {
    id: 'schemes',
    title_en: 'Government Schemes',
    title_ta: 'அரசு திட்டங்கள்',
    description_en: 'Welfare & benefits info',
    description_ta: 'நலச்செயல் மற்றும் சலுகைகள்',
    color: 'bg-blue-600 hover:bg-blue-700',
    icon: '🏛️'
  },
  {
    id: 'education',
    title_en: 'Education',
    title_ta: 'கல்வி',
    description_en: 'Schools and resources',
    description_ta: 'பள்ளிகள் மற்றும் வளங்கள்',
    color: 'bg-green-600 hover:bg-green-700',
    icon: '📚'
  },
  {
    id: 'health',
    title_en: 'Health',
    title_ta: 'சுகாதாரம்',
    description_en: 'Hospitals and clinics',
    description_ta: 'மருத்துவமனைகள் மற்றும் மருத்துவ நிலையங்கள்',
    color: 'bg-pink-600 hover:bg-pink-700',
    icon: '⚕️'
  },
  {
    id: 'utilities',
    title_en: 'Public Utilities',
    title_ta: 'பொது சேவைகள்',
    description_en: 'Electricity, water, waste',
    description_ta: 'மின்சாரம், நீர், கழிவு',
    color: 'bg-amber-600 hover:bg-amber-700',
    icon: '🏗️'
  },
  {
    id: 'agriculture',
    title_en: 'Agriculture & Livelihood',
    title_ta: 'விவசாயம் மற்றும் வாழ்வு',
    description_en: 'Farming & weaving support',
    description_ta: 'விவசாயம் மற்றும் நெசவு ஆதரவு',
    color: 'bg-green-700 hover:bg-green-800',
    icon: '👩‍🌾'
  },
  {
    id: 'legal',
    title_en: 'Legal Aid',
    title_ta: 'சட்ட உதவி',
    description_en: 'Rights & legal resources',
    description_ta: 'உரிமைகள் மற்றும் சட்ட வளங்கள்',
    color: 'bg-indigo-600 hover:bg-indigo-700',
    icon: '⚖️'
  },
  {
    id: 'transport',
    title_en: 'Transport',
    title_ta: 'போக்குவரத்து',
    description_en: 'Bus, train, auto services',
    description_ta: 'பேருந்து, ரயில், ஆட்டோ சேவைகள்',
    color: 'bg-blue-700 hover:bg-blue-800',
    icon: '🚌'
  },
  {
    id: 'skills',
    title_en: 'Skills & Jobs',
    title_ta: 'திறன் மற்றும் வேலைகள்',
    description_en: 'Training & job opportunities',
    description_ta: 'பயிற்சி மற்றும் வேலை வாய்ப்புகள்',
    color: 'bg-purple-600 hover:bg-purple-700',
    icon: '🛠️'
  }
]

export default function Home() {
  const [language, setLanguage] = useState('en')
  const [searchQuery, setSearchQuery] = useState('')
  const [offlineStatus, setOfflineStatus] = useState(true)

  useEffect(() => {
    // Check offline status
    setOfflineStatus(navigator.onLine)
    window.addEventListener('online', () => setOfflineStatus(true))
    window.addEventListener('offline', () => setOfflineStatus(false))
  }, [])

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Digital Civic Hub',
          text: 'Access civic resources, emergency contacts, and government schemes offline!',
          url: window.location.href,
        })
      } catch (err) {
        console.error('Share failed:', err)
      }
    }
  }

  const filteredCategories = categories.filter(cat => {
    const lang = language === 'en'
    const text = lang ? `${cat.title_en} ${cat.description_en}` : `${cat.title_ta} ${cat.description_ta}`
    return text.toLowerCase().includes(searchQuery.toLowerCase())
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="sticky top-0 bg-white border-b border-slate-200 shadow-sm z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Digital Civic Hub</h1>
            <p className="text-xs text-slate-600">Community Resource Portal</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
              className="p-2 hover:bg-slate-100 rounded-lg transition"
              aria-label="Toggle language"
            >
              <Globe className="w-5 h-5 text-blue-600" />
            </button>
            <button
              onClick={handleShare}
              className="p-2 hover:bg-slate-100 rounded-lg transition"
              aria-label="Share"
            >
              <Share2 className="w-5 h-5 text-blue-600" />
            </button>
          </div>
        </div>

        {/* Offline Badge */}
        {!offlineStatus && (
          <div className="bg-yellow-50 border-t border-yellow-200 px-4 py-2">
            <p className="text-xs text-yellow-800 font-medium">⚠️ You are offline - viewing cached data</p>
          </div>
        )}
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <Suspense fallback={<Loading />}>
              <input
                type="text"
                placeholder={language === 'en' ? 'Search resources...' : 'வளங்களை தேடுங்கள்...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </Suspense>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h2 className="font-semibold text-slate-900 mb-2">
            {language === 'en' ? 'Welcome to Your Community Hub' : 'உங்கள் சமூக மையத்திற்கு வரவேற்கிறோம்'}
          </h2>
          <p className="text-sm text-slate-700">
            {language === 'en'
              ? 'Access essential civic resources, emergency contacts, and government schemes. This resource works both online and offline.'
              : 'அத்தியாவசிய பொதுசேவை வளங்கள், அவசரகால தொடர்புகள் மற்றும் அரசு திட்டங்களை அணுகவும்.'}
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {filteredCategories.map((category) => (
            <Link
              key={category.id}
              href={`/${category.id}`}
              className={`${category.color} text-white rounded-lg p-4 transition transform hover:scale-105 active:scale-95 shadow-md`}
            >
              <div className="text-3xl mb-2">{category.icon}</div>
              <h3 className="font-bold text-sm mb-1">
                {language === 'en' ? category.title_en : category.title_ta}
              </h3>
              <p className="text-xs opacity-90">
                {language === 'en' ? category.description_en : category.description_ta}
              </p>
            </Link>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-8">
            <p className="text-slate-600">
              {language === 'en' ? 'No resources found' : 'வளங்கள் கிடைக்கவில்லை'}
            </p>
          </div>
        )}

        {/* Quick Links */}
        <div className="bg-slate-100 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-slate-900 mb-3">
            {language === 'en' ? 'Quick Links' : 'விரைவு இணைப்புகள்'}
          </h3>
          <div className="flex flex-col gap-2">
            <Link
              href="/feedback"
              className="p-3 bg-white rounded border border-slate-300 text-slate-700 hover:bg-slate-50 transition text-sm"
            >
              {language === 'en' ? '📝 Submit Feedback' : '📝 கருத்தை சமர்ப்பிக்கவும்'}
            </Link>
            <Link
              href="/tutorials"
              className="p-3 bg-white rounded border border-slate-300 text-slate-700 hover:bg-slate-50 transition text-sm"
            >
              {language === 'en' ? '🎓 Learning Modules' : '🎓 கற்றல் தொகுப்புகள்'}
            </Link>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-4 border-t border-slate-200">
          <p className="text-xs text-slate-600">
            {language === 'en'
              ? 'Built by IIT Tirupati NSS Unit for Kanchipuram Community'
              : 'IIT திருப்தி NSS அலகு திருப்தி சமூகத்திற்கு கட்டப்பட்டது'}
          </p>
          <p className="text-xs text-slate-500 mt-1">NSS Motto: Not Me, But You 🤝</p>
        </footer>
      </main>
    </div>
  )
}

export const unstable_getServerSession = () => {
  return null
}
