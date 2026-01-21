'use client'

import { useState } from 'react'
import { ArrowLeft, MapPin, Phone, Globe, Clock } from 'lucide-react'
import Link from 'next/link'

export default function HealthPage() {
  const [language, setLanguage] = useState('en')

  const facilities = [
    {
      name_en: 'Kanchipuram Primary Health Center (PHC)',
      name_ta: 'கஞ்சிபுரம் முதன்மை சுகாதார நிலையம்',
      type_en: 'Primary Health Center',
      type_ta: 'प्राथमिक स्वास्थ्य केंद्र',
      address_en: 'Hospital Road, Kanchipuram',
      address_ta: 'ரோగி மார்க, கஞ்சிபுரம்',
      phone: '+91-44-2722-1234',
      hours_en: '24/7 Emergency, 8 AM - 5 PM OPD',
      hours_ta: '24/7 அவசரகாலம், 8 முக்கிய மணிகள் - 5 முக்கிய மணிகள் OPD',
      services_en: ['General OPD', 'Maternity & Child Health', 'Immunization', 'Emergency Care'],
      services_ta: ['பொதுவ OPD', 'மாத்ரித்துவம் மற்றும் சிறு பொறுத்துவம்', 'புலிமரம்', 'உறுதி சேவைகள்']
    },
    {
      name_en: 'Kanchipuram Government Hospital',
      name_ta: 'கஞ்சிபுரம் அரசு அலமரம்',
      type_en: 'Government Hospital',
      type_ta: 'अरசு அलமரம்',
      address_en: 'Medical College Road, Kanchipuram',
      address_ta: 'சிகித்ஸா கல்லை பெறு, கஞ்சிபுரம்',
      phone: '+91-44-2722-5678',
      hours_en: '24/7 Emergency, 8 AM - 6 PM OPD',
      hours_ta: '24/7 அவசரகாலம், 8 முக்கிய மணிகள் - 6 முக்கிய மணிகள் OPD',
      services_en: ['In-patient Wards', 'Surgical Services', 'Lab & Imaging', 'ICU', 'Ambulance'],
      services_ta: ['ரோகி வார்ட்ஸ்', 'சுரgeries', 'பரிடிட்டம் மற்றும் இமேஜிஂகிறது', 'ICU', 'அம்பூலன்ஸ்']
    }
  ]

  const healthPrograms = [
    {
      title_en: 'Ayushman Bharat (PMJAY)',
      title_ta: 'ஆயுஷ்மான் பாரத் (PMJAY)',
      description_en: 'Free health insurance up to ₹5 lakh per family',
      link: 'https://pmjay.gov.in'
    },
    {
      title_en: 'Reproductive & Child Health',
      title_ta: 'பிராజானை மற்றும் சிறு பொறுத்துவம்',
      description_en: 'Free maternity and child health services',
      link: 'https://tnhealth.tn.gov.in/'
    },
    {
      title_en: 'National Immunization Program',
      title_ta: 'ராச்டிரீ புலிமர கார்ய முறை',
      description_en: 'Free vaccinations for children and adults',
      link: 'https://www.mohfw.gov.in/?q=en/Organisation/Departments-of-Health-and-Family-Welfare/immunization'
    },
    {
      title_en: 'Mental Health Support',
      title_ta: 'தோல்வி பொறுத்துவ மூலம்',
      description_en: 'Counseling and mental health services',
      link: 'https://www.mohfw.gov.in/'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-pink-600 text-white sticky top-0 z-10 shadow-md">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link
            href="/"
            className="p-2 hover:bg-pink-500 rounded-lg transition"
            aria-label="Back to home"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">⚕️ Health Services</h1>
            <p className="text-xs opacity-90">
              {language === 'en' ? 'Hospitals & health programs' : 'அலமரங்கள் மற்றும் பொறுத்துவ கார்யங்கள்'}
            </p>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="p-2 hover:bg-pink-500 rounded-lg transition"
            aria-label="Toggle language"
          >
            🌐
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        {/* Medical Facilities */}
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Nearby Medical Facilities' : 'அருந்து சிகித்ஸா அலமரங்கள்'}
          </h2>

          <div className="space-y-4">
            {facilities.map((facility, idx) => (
              <div key={idx} className="bg-white border border-pink-200 rounded-lg p-4 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-1">
                  {language === 'en' ? facility.name_en : facility.name_ta}
                </h3>
                <p className="text-sm text-pink-600 font-medium mb-3">
                  {language === 'en' ? facility.type_en : facility.type_ta}
                </p>

                <div className="space-y-2 text-sm mb-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-pink-600" />
                    <span className="text-slate-700">{language === 'en' ? facility.address_en : facility.address_ta}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-pink-600" />
                    <a href={`tel:${facility.phone}`} className="text-pink-600 hover:underline font-medium">
                      {facility.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-pink-600" />
                    <span className="text-slate-700">{language === 'en' ? facility.hours_en : facility.hours_ta}</span>
                  </div>
                </div>

                {/* Services */}
                <div className="bg-pink-50 rounded p-3 text-sm">
                  <p className="font-semibold text-slate-900 mb-2">
                    {language === 'en' ? 'Services Available:' : 'உபலக்கை வகுத்துகிறது:'}
                  </p>
                  <ul className="space-y-1 text-slate-700">
                    {(language === 'en' ? facility.services_en : facility.services_ta).map((service, sidx) => (
                      <li key={sidx}>• {service}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Health Programs */}
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Government Health Programs' : 'அரசு பொறுத்துவ கார்யங்கள்'}
          </h2>

          <div className="space-y-3">
            {healthPrograms.map((program, idx) => (
              <a
                key={idx}
                href={program.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white border border-pink-200 rounded-lg p-4 hover:shadow-md hover:border-pink-400 transition"
              >
                <h3 className="font-bold text-slate-900 mb-1">
                  {language === 'en' ? program.title_en : program.title_ta}
                </h3>
                <p className="text-sm text-slate-600 mb-3">{program.description_en}</p>
                <div className="flex items-center gap-2 text-pink-600 text-sm font-medium">
                  {language === 'en' ? 'Learn More' : 'மேலும் வலுவான விவரங்களை அறிவு'}
                  <span>→</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Health Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-slate-900 mb-3">
            {language === 'en' ? 'Health Tips' : 'பொறுத்துவ முறைகள்'}
          </h3>
          <ul className="text-sm text-slate-700 space-y-2">
            <li>✓ {language === 'en' ? 'Regular health checkups are important' : 'வழக்கும் பொறுத்துவ மருத்துவ தீர்வுகள் முக்கியம்'}</li>
            <li>✓ {language === 'en' ? 'Keep all vaccinations up to date' : 'அனைத்து புலிமரங்களையும் அதிகாரிக்க வேண்டும்'}</li>
            <li>✓ {language === 'en' ? 'Maintain proper hygiene and sanitation' : 'வழக்கும் தீவு மற்றும் தொடர்பு மைக்கவேண்டும்'}</li>
            <li>✓ {language === 'en' ? 'Drink clean water and eat nutritious food' : 'தொடர்பு வழக்கும் பொறுத்துவ மருத்துவ தீர்வுகள் முக்கியம்'}</li>
            <li>✓ {language === 'en' ? 'Exercise regularly and manage stress' : 'வழக்கும் பொறுத்துவ மருத்துவ தீர்வுகள் முக்கியம்'}</li>
          </ul>
        </div>

        {/* Footer Navigation */}
        <div className="mb-6">
          <Link
            href="/"
            className="w-full block text-center py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-lg font-medium transition"
          >
            {language === 'en' ? '← Back to Home' : '← முகம் வாழ்வு'}
          </Link>
        </div>
      </main>
    </div>
  )
}
