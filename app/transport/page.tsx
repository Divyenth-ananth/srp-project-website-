'use client'

import { useState } from 'react'
import { Phone, Clock, MapPin, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function TransportHub() {
  const [language, setLanguage] = useState('en')

  const busServices = [
    {
      service_en: 'TNSTC (Tamil Nadu State Transport Corporation)',
      service_ta: 'TNSTC (தமிழ்நாடு அரசு பரिवहन निगम)',
      type_en: 'Government Bus Service',
      type_ta: 'அரசு பேருந்து சேவை',
      phone: '+91-44-2722-1500',
      routes_en: 'Local routes, interstate buses to Chennai, Bangalore, Tirupati',
      routes_ta: 'স్థానीয় маршруты, Chennai, Bangalore, Tirupati की अंतरराज्यीय बसें',
      website: 'https://www.tnstc.in'
    },
    {
      service_en: 'Private Bus Operators',
      service_ta: 'தனியார் பேருந்து ஆபરेட்டர்கள்',
      type_en: 'Private Transport',
      type_ta: 'தனியார் போக்குவரத்து',
      phone: 'Multiple operators',
      routes_en: 'Express buses, comfort buses to major cities',
      routes_ta: 'വിപ്ളവ് ബസ്സ്, പ്രധാന നഗരങ്ങളിലേക്കുള്ള സുഖകരമായ ബസ്സ്',
      website: 'https://www.redbus.in/'
    }
  ]

  const autoRickshaw = [
    {
      stand_en: 'Central Bus Stand Auto Rickshaw Stand',
      stand_ta: 'மாயला பேருந்து நிலையம் ऑटो रिक्शा स्टैंड',
      phone: '+91-44-2722-0900',
      availability_en: '24/7 availability, fixed rates based on distance',
      availability_ta: '24/7 उपलब्धता, दूरी के अनुसार निर्धारित दरें'
    },
    {
      stand_en: 'Temple Main Road Auto Stand',
      stand_ta: 'விமான் முக्கிய சாலை ऑटो स्टैंड',
      phone: '+91-44-2722-1200',
      availability_en: 'Early morning to late night, known for fair rates',
      availability_ta: 'प्रातःकाल से रात को देर तक, उचित दरों के लिए जाना जाता है'
    }
  ]

  const trainServices = [
    {
      station_en: 'Kanchipuram Railway Station',
      station_ta: 'கஞ்சிபுரம் ரेல్వે స్టేशన్',
      phone: '+91-44-2722-2000',
      services_en: ['Local trains to Chennai (40 min)', 'Tirupati route trains', 'Express trains to Bangalore'],
      services_ta: ['Chennai வუ் স्थानीय ट्रेनें (40 मिनट)', 'Tirupati मार्ग ट्रेनें', 'Bangalore के लिए एक्सप्रेस ट्रेनें']
    }
  ]

  const tips = [
    {
      tip_en: 'Ask for bus timings from TNSTC office or bus stand',
      tip_ta: 'TNSTC कार्यालय या बस स्टैंड से बस समय पूछें'
    },
    {
      tip_en: 'For long journeys, book tickets 1-2 days in advance',
      tip_ta: 'लंबी यात्रा के लिए 1-2 दिन पहले टिकट बुक करें'
    },
    {
      tip_en: 'Auto rickshaws - negotiate fare before boarding or use meter',
      tip_ta: 'ऑटो रिक्शा - चढ़ने से पहले किराया तय करें या मीटर का उपयोग करें'
    },
    {
      tip_en: 'Check train schedule on Indian Railways website',
      tip_ta: 'भारतीय रेलवे वेबसाइट पर ट्रेन शेड्यूल देखें'
    }
  ]

  return (
    <div className="min-h-screen bg-blue-50">
      <header className="bg-blue-800 text-white sticky top-0 z-10 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="p-2 hover:bg-blue-700 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-bold text-lg">{language === 'en' ? 'Transport & Connectivity' : 'போக்குவரத்து மற்றும் இணைப்பு'}</h1>
            <p className="text-xs opacity-90">{language === 'en' ? 'Bus, train, auto services' : 'பேருந்து, ரயில், ऑटो सेवाएं'}</p>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="ml-auto p-2 hover:bg-blue-700 rounded-lg transition text-sm font-medium"
          >
            {language === 'en' ? 'Tamil' : 'English'}
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Bus Services' : 'पेरू సేవაः'}
          </h2>

          <div className="space-y-4">
            {busServices.map((service, idx) => (
              <div key={idx} className="bg-white border-l-4 border-blue-500 rounded-lg p-4 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-1">
                  {language === 'en' ? service.service_en : service.service_ta}
                </h3>
                <p className="text-xs text-blue-600 font-medium mb-2">
                  {language === 'en' ? service.type_en : service.type_ta}
                </p>
                <a
                  href={`tel:${service.phone}`}
                  className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-medium text-sm mb-2"
                >
                  <Phone className="w-4 h-4" />
                  {service.phone}
                </a>
                <p className="text-sm text-slate-600 mb-2">
                  <span className="font-semibold">{language === 'en' ? 'Routes:' : 'मार्गाः'}</span>
                  {' '}
                  {language === 'en' ? service.routes_en : service.routes_ta}
                </p>
                {service.website && (
                  <a href={service.website} target="_blank" rel="noopener noreferrer" className="text-blue-700 text-sm hover:underline">
                    {language === 'en' ? 'Website →' : 'वेबसाइट →'}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Auto-Rickshaw Stands' : 'ऑटो-रिक्शा स्टेंड'}
          </h2>

          <div className="space-y-3">
            {autoRickshaw.map((stand, idx) => (
              <div key={idx} className="bg-white border border-blue-200 rounded-lg p-4">
                <h3 className="font-bold text-slate-900 mb-2">
                  {language === 'en' ? stand.stand_en : stand.stand_ta}
                </h3>
                <a
                  href={`tel:${stand.phone}`}
                  className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-medium text-sm mb-2"
                >
                  <Phone className="w-4 h-4" />
                  {stand.phone}
                </a>
                <p className="text-sm text-slate-600">
                  {language === 'en' ? stand.availability_en : stand.availability_ta}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Train Services' : 'ट्रेन सेवा'}
          </h2>

          <div className="space-y-4">
            {trainServices.map((train, idx) => (
              <div key={idx} className="bg-white border-l-4 border-blue-500 rounded-lg p-4 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">
                  {language === 'en' ? train.station_en : train.station_ta}
                </h3>
                <a
                  href={`tel:${train.phone}`}
                  className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-medium text-sm mb-3"
                >
                  <Phone className="w-4 h-4" />
                  {train.phone}
                </a>
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    {language === 'en' ? 'Key Routes:' : 'मुख्य मार्ग:'}
                  </p>
                  <ul className="text-sm text-slate-600 space-y-1">
                    {(language === 'en' ? train.services_en : train.services_ta).map((service, i) => (
                      <li key={i}>• {service}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-teal-50 border border-teal-300 rounded-lg p-4">
          <h3 className="font-bold text-slate-900 mb-3">
            {language === 'en' ? 'Travel Tips' : 'यात्रा सुझाव'}
          </h3>

          <ul className="text-sm text-slate-700 space-y-2">
            {tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-teal-600 font-bold mt-0.5">✓</span>
                <span>{language === 'en' ? tip.tip_en : tip.tip_ta}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  )
}
