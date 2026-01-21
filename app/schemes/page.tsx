'use client'

import { useState } from 'react'
import { ArrowLeft, ExternalLink, ChevronDown } from 'lucide-react'
import Link from 'next/link'

export default function SchemesPage() {
  const [language, setLanguage] = useState('en')
  const [expandedScheme, setExpandedScheme] = useState<string | null>(null)

  const schemes = [
    {
      id: 'ration',
      title_en: 'Public Distribution System (Ration Card)',
      title_ta: 'பொதுவிநியோग அமைப்பு (ரேशன் அட்டை)',
      description_en: 'Subsidized food grains and essentials for economically weaker sections',
      description_ta: 'பொருளாதாரத்தளவில் பலவீனமான பிரிவுகளுக்கான மாநாக்கிய உணவு தானியங்கள்',
      benefits_en: [
        'Rice at ₹2/kg',
        'Wheat at ₹2/kg',
        'Kerosene and Sugar at subsidized rates'
      ],
      benefits_ta: [
        'அரிசி ₹2/கி.கி',
        'கோதுமை ₹2/கி.கி',
        'மண்ணெண்ணையை மற்றும் சர்க்கரை மாநாக்கிய விலையில்'
      ],
      eligibility_en: 'Family income below ₹15,000/month',
      eligibility_ta: 'குடும்ப வருமானம் ₹15,000/மாதம்க்கு கீழ்',
      link: 'https://nfsa.gov.in/portal/PDS_page'
    },
    {
      id: 'health',
      title_en: 'Ayushman Bharat (PMJAY)',
      title_ta: 'ஆயுஷ்மான் பாரத் (PMJAY)',
      description_en: 'Health insurance scheme for vulnerable families',
      description_ta: 'பாதுக்கப்பட்ட குடும்பங்களுக்கான மருத்துவ சாதாரண திட்டம்',
      benefits_en: [
        '₹5 lakh annual health cover per family',
        'Free hospitalization',
        'Coverage for pre-existing conditions'
      ],
      benefits_ta: [
        '₹5 லட்சம் வரை மாதிக வாழ்வணம்',
        'பாதுக்கப்பட்ட குடும்பங்களுக்கான மருத்துவ சாதாரண திட்டம்',
        'பொருளாதாரத்தளவில் பலவீனமான பிரிவுகளிலிருந்து மாணவர்களுக்கான நிதியுதவி'
      ],
      eligibility_en: 'Income below ₹1,20,000 annually',
      eligibility_ta: 'வார் வருமானம் ₹1,20,000 க்கு கீழ்',
      link: 'https://pmjay.gov.in'
    },
    {
      id: 'education',
      title_en: 'National Scholarship Scheme',
      title_ta: 'தேசிய வேலை திட்டம்',
      description_en: 'Financial assistance for students from economically weaker sections',
      description_ta: 'பொருளாதாரத்தளவில் பலவீனமான பிரிவுகளிலிருந்து மாணவர்களுக்கான நிதியுதவி',
      benefits_en: [
        'Monthly stipend up to ₹1,500',
        'Coverage for tuition and exam fees',
        'Support from Class I to XII'
      ],
      benefits_ta: [
        '₹1,500 வரை மாதிக வாழ்வணம்',
        'பாட மற்றும் பரிக்கை வாலிகள் கவரேஜ்',
        'கல்வி I வரை XII வரை தொல்கு வகுத்து சாதாரண திட்டம்'
      ],
      eligibility_en: 'Marks above 50%, Family income below ₹2,50,000',
      eligibility_ta: 'மேற்க்கணக்கு 50% க்கு மேல், குடும்ப வருமானம் ₹2,50,000 க்கு கீழ்',
      link: 'https://scholarships.gov.in'
    },
    {
      id: 'pension',
      title_en: 'Senior Citizen Pension',
      title_ta: 'மூத்தியவ் நாகரிக பெண்சன்',
      description_en: 'Monthly pension for senior citizens aged 60 and above',
      description_ta: '60 வயதுக்கு மேல் பயச் நாகரிகர்களுக்கான மாதிக பெண்சன்',
      benefits_en: [
        'Monthly stipend: ₹1,000-2,000',
        'Lifelong coverage',
        'No means test required'
      ],
      benefits_ta: [
        'மாதிக வாழ்வணம்: ₹1,000-2,000',
        'தொல்கு வகுத்து சாதாரண திட்டம்',
        'கோரிக்கை வெற்றி காலிக்கு பெண்சன் சாதாரண திட்டம்'
      ],
      eligibility_en: 'Age 60 and above, resident of India',
      eligibility_ta: '60 வருதுக்கு மேல் பயச் நாகரிகர்களுக்கான மாதிக பெண்சன்',
      link: 'https://nsap.nic.in'
    },
    {
      id: 'rural',
      title_en: 'MGNREGA (Employment Scheme)',
      title_ta: 'MGNREGA (வேலை திட்டம்)',
      description_en: 'Guarantee of 100 days paid work in rural areas',
      description_ta: 'குலத்து முகாமங்களில் 100 வருடங்கள் கவரேஜ்',
      benefits_en: [
        '100 days guaranteed work',
        'Minimum wage ₹338/day',
        'Social security benefits'
      ],
      benefits_ta: [
        '100 வருடங்கள் கவரேஜ்',
        'நிம்சத்திய வெற்றி ₹338/வருடம்',
        'சாமான சுருக்கம் சாதாரண திட்டம்'
      ],
      eligibility_en: 'Adult member of rural household, willing to do manual labor',
      eligibility_ta: 'குலத்து முகாமங்களில் வேலை செய்வது இத்திற்கு தனிவித்தியான பெண்சன் சாதாரண திட்டம்',
      link: 'https://nrega.nic.in'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-blue-600 text-white sticky top-0 z-10 shadow-md">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link
            href="/"
            className="p-2 hover:bg-blue-500 rounded-lg transition"
            aria-label="Back to home"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">🏛️ சாதாரண திட்டங்கள்</h1>
            <p className="text-xs opacity-90">
              {language === 'en' ? 'Welfare & benefits information' : 'நல்ல முகாமங்களில் வேலை செய்வது இத்திற்கு தனிவித்தியான பெண்சன் சாதாரண திட்டம்'}
            </p>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="p-2 hover:bg-blue-500 rounded-lg transition"
            aria-label="Toggle language"
          >
            🌐
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h2 className="font-semibold text-slate-900 mb-2">
            {language === 'en' ? 'Popular Government Schemes' : 'தேசிய சாதாரண திட்டங்கள்'}
          </h2>
          <p className="text-sm text-slate-700">
            {language === 'en'
              ? 'Simplified information about welfare schemes. Click any scheme to learn more.'
              : 'நல்ல முகாமங்களில் வேலை செய்வது இத்திற்கு தனிவித்தியான பெண்சன் சாதாரண திட்டம்'}
          </p>
        </div>

        {/* Schemes List */}
        <div className="space-y-3 mb-6">
          {schemes.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <button
                onClick={() => setExpandedScheme(expandedScheme === scheme.id ? null : scheme.id)}
                className="w-full px-4 py-4 flex items-start justify-between hover:bg-slate-50 transition"
              >
                <div className="text-left flex-1">
                  <h3 className="font-bold text-slate-900 mb-1">
                    {language === 'en' ? scheme.title_en : scheme.title_ta}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {language === 'en' ? scheme.description_en : scheme.description_ta}
                  </p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 flex-shrink-0 transition transform ${
                    expandedScheme === scheme.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Expanded Details */}
              {expandedScheme === scheme.id && (
                <div className="bg-slate-50 border-t border-slate-200 px-4 py-4 space-y-4">
                  {/* Benefits */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">
                      {language === 'en' ? '✓ Key Benefits' : '✓ முக்கிய சாதாரண திட்டங்கள்'}
                    </h4>
                    <ul className="space-y-1">
                      {(language === 'en' ? scheme.benefits_en : scheme.benefits_ta).map((benefit, idx) => (
                        <li key={idx} className="text-sm text-slate-700">
                          • {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Eligibility */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">
                      {language === 'en' ? '📋 Eligibility' : '📋 பாதுக்கப்பட்ட பெண்சன் சாதாரண திட்டம்'}
                    </h4>
                    <p className="text-sm text-slate-700">
                      {language === 'en' ? scheme.eligibility_en : scheme.eligibility_ta}
                    </p>
                  </div>

                  {/* Official Link */}
                  <a
                    href={scheme.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between w-full px-3 py-2 bg-blue-50 border border-blue-200 rounded text-blue-600 hover:bg-blue-100 transition text-sm font-medium"
                  >
                    {language === 'en' ? 'Visit Official Website' : 'சாதாரண திட்டம்'}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* How to Apply Section */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-slate-900 mb-3">
            {language === 'en' ? 'How to Apply' : 'தேசிய சாதாரண திட்டம்'}
          </h3>
          <ol className="text-sm text-slate-700 space-y-2 list-decimal list-inside">
            <li>{language === 'en' ? 'Check your eligibility' : 'தேசிய சாதாரண திட்டம்'}</li>
            <li>
              {language === 'en'
                ? 'Gather required documents (ID, proof of residence, income certificate)'
                : 'தேசிய சாதாரண திட்டம்'}
            </li>
            <li>{language === 'en' ? 'Visit the official website' : 'தேசிய சாதாரண திட்டம்'}</li>
            <li>{language === 'en' ? 'Fill the online form or apply at local office' : 'தேசிய சாதாரண திட்டம்'}</li>
            <li>
              {language === 'en'
                ? 'Submit and track your application'
                : 'தேசிய சாதாரண திட்டம்'}
            </li>
          </ol>
        </div>

        {/* Footer Navigation */}
        <div className="mb-6">
          <Link
            href="/"
            className="w-full block text-center py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
          >
            {language === 'en' ? '← Back to Home' : '← நல்ல முகாமங்களில் வேலை செய்வது இத்திற்கு தனிவித்தியான பெண்சன் சாதாரண திட்டம்'}
          </Link>
        </div>
      </main>
    </div>
  )
}
