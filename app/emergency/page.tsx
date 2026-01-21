'use client'

import { useState, useEffect } from 'react'
import { Phone, MapPin, Clock, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function EmergencyHub() {
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    document.documentElement.style.backgroundColor = '#fee2e2'
  }, [])

  const emergencyServices = [
    {
      id: 'police',
      title_en: 'Police',
      title_ta: 'போலீஸ்',
      number: '100',
      icon: '🚔',
      color: 'bg-red-700 hover:bg-red-800'
    },
    {
      id: 'ambulance',
      title_en: 'Ambulance',
      title_ta: 'অ্যাম্বুলেন্স',
      number: '102',
      icon: '🚑',
      color: 'bg-red-600 hover:bg-red-700'
    },
    {
      id: 'fire',
      title_en: 'Fire Station',
      title_ta: 'தீயணைப்பு நிலையம்',
      number: '101',
      icon: '🚒',
      color: 'bg-orange-700 hover:bg-orange-800'
    },
    {
      id: 'disaster',
      title_en: 'Disaster Relief',
      title_ta: 'பேரிடர் நிவாரணம்',
      number: '1077',
      icon: '🆘',
      color: 'bg-red-800 hover:bg-red-900'
    }
  ]

  const localResources = [
    {
      title_en: 'Kanchipuram Primary Health Center',
      title_ta: 'கஞ்சிபுரம் முதன்மை சுகாதார நிலையம்',
      address_en: 'Main Street, Kanchipuram',
      address_ta: 'முக்கிய வீதி, கஞ்சிபுரம்',
      phone: '+91-44-2722-1234',
      distance_en: '0.8 km away',
      distance_ta: '0.8 கி.மீ தூரத்தில்'
    }
  ]

  return (
    <div className="min-h-screen bg-red-50">
      {/* Header */}
      <header className="bg-red-700 text-white sticky top-0 z-10 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="p-2 hover:bg-red-600 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-bold text-lg">{language === 'en' ? 'Emergency Services' : 'அவசரகால சேவைகள்'}</h1>
            <p className="text-xs opacity-90">{language === 'en' ? 'Quick access to help' : 'உதவிக்கான விரைவு அணுகல்'}</p>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="ml-auto p-2 hover:bg-red-600 rounded-lg transition text-sm font-medium"
          >
            {language === 'en' ? 'Tamil' : 'English'}
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        {/* Emergency Hotlines */}
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4 text-lg">
            {language === 'en' ? 'Emergency Hotlines' : 'அவசரகால தொலைபேசி'}
          </h2>

          <div className="grid grid-cols-2 gap-4">
            {emergencyServices.map((service) => (
              <a
                key={service.id}
                href={`tel:${service.number}`}
                className={`${service.color} text-white rounded-lg p-6 transition transform hover:scale-105 active:scale-95 shadow-lg text-center`}
              >
                <div className="text-4xl mb-2">{service.icon}</div>
                <h3 className="font-bold text-sm mb-1">
                  {language === 'en' ? service.title_en : service.title_ta}
                </h3>
                <p className="text-2xl font-bold">{service.number}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Nearest Medical Facilities */}
        <div className="mb-6">
          <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-red-600" />
            {language === 'en' ? 'Nearby Medical Facilities' : 'அருகே மருத்துவ வசதிகள்'}
          </h2>

          <div className="space-y-3">
            {localResources.map((facility, idx) => (
              <div key={idx} className="bg-white border-2 border-red-300 rounded-lg p-4 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">
                  {language === 'en' ? facility.title_en : facility.title_ta}
                </h3>
                <div className="space-y-1 text-sm text-slate-700">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-600" />
                    <span>{language === 'en' ? facility.address_en : facility.address_ta}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-red-600" />
                    <a href={`tel:${facility.phone}`} className="text-red-600 hover:underline font-medium">
                      {facility.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-2 text-slate-600">
                    <Clock className="w-4 h-4" />
                    {language === 'en' ? facility.distance_en : facility.distance_ta}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Guidelines */}
        <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-4">
          <h3 className="font-bold text-slate-900 mb-3">
            {language === 'en' ? 'Emergency Guidelines' : 'அவசரகால வழிகாட்டுதல்'}
          </h3>
          <ul className="text-sm text-slate-700 space-y-2">
            <li>✓ {language === 'en' ? 'Stay calm and provide clear information' : 'அமைதியாக இருந்து தெளிவான தகவல் வழங்கவும்'}</li>
            <li>✓ {language === 'en' ? 'Provide your exact location and emergency type' : 'உங்கள் சரியான இருப்பிடம் மற்றும் அவசரகால வகையை வழங்கவும்'}</li>
            <li>✓ {language === 'en' ? 'Follow dispatcher instructions carefully' : 'விநியোகকர் வழிமுறைகளைச் சரியாக பின்பற்றவும்'}</li>
            <li>✓ {language === 'en' ? 'Keep the line open until help arrives' : 'உதவி வரும் வரை வரியை திறந்து வைக்கவும்'}</li>
          </ul>
        </div>
      </main>
    </div>
  )
}
