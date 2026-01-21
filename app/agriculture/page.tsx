'use client'

import { useState } from 'react'
import { Phone, TrendingUp, Leaf, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function AgricultureHub() {
  const [language, setLanguage] = useState('en')

  const resources = [
    {
      title_en: 'Uzhavan App',
      title_ta: 'உழவன் பயன்பாடு',
      description_en: 'Agricultural information, weather updates, soil testing at low cost',
      description_ta: 'விவசாய தகவல், வானிலை புகாப்பு, மண் சோதனை குறைந்த விலையில்',
      link: 'https://play.google.com/store/apps/details?id=agri.tnagri&hl=en_IN',
      icon: '📱'
    },
    {
      title_en: 'Mandi Market Prices',
      title_ta: 'மண்டி சந்தை விலைகள்',
      description_en: 'Daily agricultural commodity prices - rice, vegetables, pulses',
      description_ta: 'தினசரி விவசாय பণ்য விலைகள் - அரிசி, காய்கறிகள், பயறுகள்',
      link: 'https://agmarknet.gov.in/home',
      icon: '📊'
    },
    {
      title_en: 'Weaver Welfare Schemes',
      title_ta: 'நெசவாளர் நல திட்டங்கள்',
      description_en: 'Handloom development, subsidies, health insurance for weavers',
      description_ta: 'கையாலை வளர்ச்சி, மானியம், நெசவாளர்களுக்கு சுகாதார保险',
      link: 'https://myhandlooms.gov.in/',
      icon: '🧵'
    },
    {
      title_en: 'Soil Health Card',
      title_ta: 'மண் ஆரோக்கிய அட்டை',
      description_en: 'Free soil testing for nutrient levels, crop recommendations',
      description_ta: 'சத்து நிலைக்கான இலவச மண் சோதனை, பயிர் பரிந்துரைகள்',
      link: 'https://soilhealth.dac.gov.in/home',
      icon: '🌾'
    },
    {
      title_en: 'Subsidy on Seeds & Fertilizers',
      title_ta: 'விதைகள் மற்றும் உரங்களில் மானியம்',
      description_en: 'Government subsidy programs for improved seeds and fertilizers',
      description_ta: 'উন्नत விதைकள় এবং उर्वरकों के लिए सरकारी सहायता कार्यक्रम',
      link: 'https://kisansuvidha.gov.in/',
      icon: '🌱'
    },
    {
      title_en: 'Crop Insurance - PM Fasal Bima',
      title_ta: 'பயிர்保险 - PM फसल बीमा',
      description_en: 'Crop insurance scheme for protection against crop failure',
      description_ta: 'फसल की विफलता के खिलाफ সুरक्षा के लिए फसल保险 योजना',
      link: 'https://pmfby.gov.in',
      icon: '📋'
    }
  ]

  const contacts = [
    {
      dept_en: 'Agricultural Extension Office',
      dept_ta: 'விவசாய সম्প्रसारण कार्यालय',
      phone: '+91-44-2722-1800',
      services_en: ['Crop advisory', 'Pest management', 'Training programs'],
      services_ta: ['பயிர் ஆலோचনை', 'பூச్చ० నియంత్రణ', 'प्रशिक्षण कार्यक्रम']
    },
    {
      dept_en: 'Weaver Cooperative Society',
      dept_ta: 'நெசவாளர் सहकारी समिति',
      phone: '+91-44-2722-2100',
      services_en: ['Selling handloom products', 'Skill training', 'Loan assistance'],
      services_ta: ['हस्तकला उत्पाद बेचना', 'कौशल प्रशिक्षण', 'ऋण सहायता']
    },
    {
      dept_en: 'District Horticulture Office',
      dept_ta: 'जिला बागवानी कार्यालय',
      phone: '+91-44-2722-3300',
      services_en: ['Fruit cultivation', 'Vegetable farming', 'Floriculture support'],
      services_ta: ['फल की खेती', 'सब्जी की खेती', 'पुष्प व्यावसाय सहायता']
    }
  ]

  return (
    <div className="min-h-screen bg-green-50">
      <header className="bg-green-700 text-white sticky top-0 z-10 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="p-2 hover:bg-green-600 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-bold text-lg">{language === 'en' ? 'Agriculture & Livelihood' : 'விவசாயம் மற்றும் வாழ்வு'}</h1>
            <p className="text-xs opacity-90">{language === 'en' ? 'Farming & weaving support' : 'விவசாயம் மற்றும் நெசவு ஆதரவு'}</p>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="ml-auto p-2 hover:bg-green-600 rounded-lg transition text-sm font-medium"
          >
            {language === 'en' ? 'Tamil' : 'English'}
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Leaf className="w-5 h-5 text-green-600" />
            {language === 'en' ? 'Resources & Schemes' : 'வளங்கள் மற்றும் திட்டங்கள்'}
          </h2>

          <div className="space-y-3">
            {resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white border border-green-300 rounded-lg p-4 hover:shadow-md hover:border-green-500 transition"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{resource.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 mb-1">
                      {language === 'en' ? resource.title_en : resource.title_ta}
                    </h3>
                    <p className="text-sm text-slate-600 mb-2">
                      {language === 'en' ? resource.description_en : resource.description_ta}
                    </p>
                    <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
                      {language === 'en' ? 'Learn more' : 'கூடுதல்தகவல்'}
                      <span>→</span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Phone className="w-5 h-5 text-green-600" />
            {language === 'en' ? 'Contact Departments' : 'যোগাযোগ বিভাগগুলি'}
          </h2>

          <div className="space-y-4">
            {contacts.map((contact, idx) => (
              <div key={idx} className="bg-white border-l-4 border-green-500 rounded-lg p-4 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">
                  {language === 'en' ? contact.dept_en : contact.dept_ta}
                </h3>
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-2 text-green-700 font-medium mb-3 hover:text-green-900"
                >
                  <Phone className="w-4 h-4" />
                  {contact.phone}
                </a>
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    {language === 'en' ? 'Services:' : 'সেবা:'}
                  </p>
                  <ul className="text-sm text-slate-600 space-y-1">
                    {(language === 'en' ? contact.services_en : contact.services_ta).map((service, i) => (
                      <li key={i}>• {service}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4">
          <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-yellow-600" />
            {language === 'en' ? 'Market Updates' : 'சந்தை புதுப்பிப்புகள்'}
          </h3>
          <p className="text-sm text-slate-700 mb-3">
            {language === 'en'
              ? 'Check daily market prices on Mandi Portal to make informed selling decisions and get better prices for your produce.'
              : 'பயிர் உற्पादನ के लिए बेहतर कीमत पाने के लिए मंडी पोर्टल पर दैनिक बाजार कीमतें देखें।'}
          </p>
          <a
            href="https://marketsdata.tn.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-700 font-medium text-sm hover:underline"
          >
            {language === 'en' ? 'View Market Prices →' : 'बाजार की कीमतें देखें →'}
          </a>
        </div>
      </main>
    </div>
  )
}
