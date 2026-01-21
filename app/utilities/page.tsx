'use client'

import { useState } from 'react'
import { Phone, MapPin, AlertCircle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function UtilitiesHub() {
  const [language, setLanguage] = useState('en')

  const utilities = [
    {
      name_en: 'Electricity Board (TNEB)',
      name_ta: 'மின்சாரம் வாரியம் (TNEB)',
      type_en: 'Power Supply',
      type_ta: 'மின் சக்தி வசதி',
      phone: '+91-44-2722-4000',
      address_en: 'Power House, Kanchipuram',
      address_ta: 'மின் நிலையம், கஞ்சிபுரம்',
      email: 'tneb.kanchipuram@tneb.in',
      services_en: ['Bill Payments', 'Connection Applications', 'Complaint Registration', 'Load Increase'],
      services_ta: ['பிल் கட்டணம்', 'இணைப்பு விண்ணப்பங்கள்', 'புகார் பதிவு', 'சுமை அதிகரிப்பு']
    },
    {
      name_en: 'Water Supply Department',
      name_ta: 'நீர் வசதி நிறுவனம்',
      type_en: 'Water & Sanitation',
      type_ta: 'நீர் மற்றும் சுகாதாரம்',
      phone: '+91-44-2722-2500',
      address_en: 'Water Works, Kanchipuram',
      address_ta: 'நீர் கூட, கஞ்சிபுரம்',
      email: 'water.kanchi@tndwsde.org',
      services_en: ['Connection Applications', 'Billing', 'Leak Reporting', 'Maintenance'],
      services_ta: ['இணைப்பு விண்ணப்பங்கள்', 'பில்லிங்', 'கசிவு அறிக்கை', 'பெயராண்ட மற்றும் பராமரிப்பு']
    },
    {
      name_en: 'Waste Management Division',
      name_ta: 'கழிவு ব்যবস्थापनা বिभाग',
      type_en: 'Waste & Sanitation',
      type_ta: 'கழிவு மற்றும் சுகாதாரம்',
      phone: '+91-44-2722-3600',
      address_en: 'Sanitation Office, Kanchipuram',
      address_ta: 'சுகாதாரம் कार्यालय, கஞ்சிபுரம்',
      email: 'waste.kanchi@municipality.tn.gov.in',
      services_en: ['Waste Collection', 'Complaint Redressal', 'Recycling Programs', 'Cleanliness Drive'],
      services_ta: ['கழிவு சংগ்রহம்', 'புகார் தீர்வு', 'மறுசுழற்சி कार्यक्रम', 'சுழ்ச்சை கর்ম']
    }
  ]

  const issues = [
    {
      problem_en: 'No electricity for 24 hours',
      problem_ta: '24 மணிக்கு மின்சாரம் இல்லை',
      solution_en: 'Call TNEB or visit nearest office with meter photo',
      solution_ta: 'TNEB அழைக்கவும் அல்லது மீட்டர் புகைப்படத்துடன் அருகே அலுவலகம் கண்டுபிடிக்கவும்'
    },
    {
      problem_en: 'Water supply not reaching home',
      problem_ta: 'நீர் வசதி வீட்டை அடையவில்லை',
      solution_en: 'Contact Water Department or register complaint online',
      solution_ta: 'நீர் நிறுவனத்தைத் தொடர்பு கொள்ளவும் அல்லது ஆன்லைன் புகார் பதிவு செய்யவும்'
    },
    {
      problem_en: 'Overflowing drainage or sewage',
      problem_ta: 'கால்வாய் அல்லது கழிவு நீர் வழிந்து செல்கிறது',
      solution_en: 'Call Sanitation Department immediately for urgent repair',
      solution_ta: 'அவசர பழுது மற்றும் சுकாதாரம் நிறுவனத்தை உடனே அழைக்கவும்'
    }
  ]

  return (
    <div className="min-h-screen bg-amber-50">
      <header className="bg-amber-600 text-white sticky top-0 z-10 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="p-2 hover:bg-amber-500 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-bold text-lg">{language === 'en' ? 'Public Utilities' : 'பொது சேவைகள்'}</h1>
            <p className="text-xs opacity-90">{language === 'en' ? 'Essential infrastructure services' : 'அத்தியாவசிய உள்கட்டமைப்பு சேவைகள்'}</p>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="ml-auto p-2 hover:bg-amber-500 rounded-lg transition text-sm font-medium"
          >
            {language === 'en' ? 'Tamil' : 'English'}
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Service Departments' : 'சேவை நிறுவனங்கள்'}
          </h2>

          <div className="space-y-4">
            {utilities.map((utility, idx) => (
              <div key={idx} className="bg-white border-l-4 border-amber-500 rounded-lg p-4 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-1">{language === 'en' ? utility.name_en : utility.name_ta}</h3>
                <p className="text-xs text-amber-600 font-medium mb-3">{language === 'en' ? utility.type_en : utility.type_ta}</p>

                <div className="space-y-2 mb-3">
                  <a
                    href={`tel:${utility.phone}`}
                    className="flex items-center gap-2 text-sm text-amber-700 hover:text-amber-900 font-medium"
                  >
                    <Phone className="w-4 h-4" />
                    {utility.phone}
                  </a>
                  <p className="text-xs text-slate-600 flex items-start gap-2">
                    <MapPin className="w-3 h-3 mt-1 flex-shrink-0" />
                    <span>{language === 'en' ? utility.address_en : utility.address_ta}</span>
                  </p>
                </div>

                <div className="bg-amber-50 rounded p-2 mb-2">
                  <p className="text-xs font-semibold text-amber-900 mb-1">
                    {language === 'en' ? 'Services:' : 'சேவைகள்:'}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {(language === 'en' ? utility.services_en : utility.services_ta).map((service, i) => (
                      <span key={i} className="text-xs bg-white text-amber-700 px-2 py-1 rounded border border-amber-200">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-300 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            {language === 'en' ? 'Common Issues & Solutions' : 'பொதுவான சிக్కლు மற்றும் தீர్வுகள்'}
          </h3>

          <div className="space-y-3">
            {issues.map((issue, idx) => (
              <div key={idx} className="border-l-4 border-orange-400 pl-3">
                <p className="text-sm font-semibold text-slate-900 mb-1">
                  {language === 'en' ? issue.problem_en : issue.problem_ta}
                </p>
                <p className="text-sm text-slate-700">
                  {language === 'en' ? issue.solution_en : issue.solution_ta}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-bold text-slate-900 mb-2">
            {language === 'en' ? 'Tips for Service Requests' : 'சேவை கோரிக்கைக்கான குறிப்புகள்'}
          </h3>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• {language === 'en' ? 'Keep your reference/meter number handy' : 'உங்கள் संदर्भ/मीटर नंबर तैयार रखें'}</li>
            <li>• {language === 'en' ? 'Take photos of the issue before calling' : 'कॉल करने से पहले समस्या की तस्वीर लें'}</li>
            <li>• {language === 'en' ? 'Note down complaint number for follow-up' : 'अनुवर्ती के लिए शिकायत संख्या नोट करें'}</li>
            <li>• {language === 'en' ? 'Keep bills and documents ready' : 'बिलों और दस्तावेजों को तैयार रखें'}</li>
          </ul>
        </div>
      </main>
    </div>
  )
}
