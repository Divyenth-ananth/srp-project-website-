'use client'

import { useState } from 'react'
import { Phone, FileText, Shield, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function LegalAidHub() {
  const [language, setLanguage] = useState('en')

  const legalServices = [
    {
      title_en: 'Free Legal Aid Clinic',
      title_ta: 'இலவச சட்ட உதவி கிளினிக்',
      address_en: 'District Court Complex, Kanchipuram',
      address_ta: 'மாவட்ட நீதிமன்ற வளாகம், கஞ்சிபுரம்',
      phone: '+91-44-2722-0800',
      timings_en: 'Monday-Friday, 10 AM - 4 PM',
      timings_ta: 'திங்கள் - வெள்ளி, 10 AM - 4 PM',
      availability_en: 'Available for economically weaker persons, SC/ST/OBC',
      availability_ta: 'आर्थिक रूप से कमजोर व्यक्तियों, SC/ST/OBC के लिए उपलब्ध'
    },
    {
      title_en: 'District Legal Services Authority',
      title_ta: 'மாவட்ட சட்ட சेवा அधिकरण',
      address_en: 'High Court Building, Kanchipuram',
      address_ta: 'உच्च நீதிமன்ற भवन, கஞ்சிபுरम्',
      phone: '+91-44-2722-1900',
      timings_en: 'Monday-Friday, 9 AM - 5 PM',
      timings_ta: 'திங்கள் - வெள்ளி, 9 AM - 5 PM',
      availability_en: 'Legal awareness programs, mediation services',
      availability_ta: 'कानूनी जागरूकता कार्यक्रम, मध्यस्थता सेवाएं'
    },
    {
      title_en: 'Women Empowerment Cell',
      title_ta: 'பெண் ক्षमता विकास कक्ष',
      address_en: 'Social Welfare Office, Kanchipuram',
      address_ta: 'सामाजिक कल्याण कार्यालय, कஞ்சிபுरम्',
      phone: '+91-44-2722-2700',
      timings_en: 'Monday-Friday, 9 AM - 1 PM, 2 PM - 5 PM',
      timings_ta: 'திங்கள் - வெள்ளி, 9 AM - 1 PM, 2 PM - 5 PM',
      availability_en: 'Support for women facing abuse, harassment, discrimination',
      availability_ta: 'महिलाओं के दुर्व्यवहार, उत्पीड़न के लिए समर्थन'
    }
  ]

  const rights = [
    {
      title_en: 'Right to Free Legal Aid',
      title_ta: 'இலவச சட்ட உதவி உரிமை',
      description_en: 'Every citizen has the right to free legal aid if they cannot afford a lawyer',
      description_ta: 'ஆதரவு அর்ப்பணம் தருணம்आनुको वकील ही गरी दिनको लागु निषेध छैन'
    },
    {
      title_en: 'Right to Fair Trial',
      title_ta: 'நியায்य परीक्षण उरिमेय',
      description_en: 'You have the right to a fair public trial and legal representation',
      description_ta: 'நீங்கள் நியாय்য பொதுத் परीक્ષा અને आইनी પ્રતિનિધિત्વのための अधिकार प्राप्त छ'
    },
    {
      title_en: 'Protection from Exploitation',
      title_ta: 'தோலுkad నుండి పrotection',
      description_en: 'Protection from child labor, human trafficking, forced labor',
      description_ta: 'बाल श्रम, मानव तस्करी, जबरदस्ती श्रम से सुरक्षा'
    },
    {
      title_en: 'Right to Information',
      title_ta: 'Information उपलब्ध उरिमेय',
      description_en: 'You can request public information under RTI (Right to Information)',
      description_ta: 'RTI के तहत सार्वजनिक जानकारी का अनुरोध कर सकते हैं'
    },
    {
      title_en: 'Consumer Rights',
      title_ta: 'நுरaimा Hakklar',
      description_en: 'Protection against defective products, unfair pricing, misleading ads',
      description_ta: 'खराब उत्पाद, अनुचित मूल्य निर्धारण के खिलाफ सुरक्षा'
    }
  ]

  const processes = [
    {
      process_en: 'How to File an FIR (First Information Report)',
      process_ta: 'FIR (முதல் தகவல் அறிக்கை) தாக్ क़ैसे करें',
      steps_en: [
        'Go to nearest Police Station with all relevant details',
        'File a written complaint with all facts and witnesses',
        'Get FIR registration number and keep for reference',
        'Follow up with police for investigation progress',
        'If police refuse, file complaint with Superintendent of Police'
      ],
      steps_ta: [
        'सभी बिंदुओं के साथ निकटतम थाना जाएं',
        'सभी तथ्यों और गवाहों के साथ लिखित शिकायत दर्ज करें',
        'FIR पंजीकरण संख्या प्राप्त करें और संदर्भ के लिए रखें',
        'जांच की प्रगति के लिए पुलिस के साथ अनुवर्ती करें',
        'यदि पुलिस इनकार करे तो SP को शिकायत दर्ज करें'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-indigo-50">
      <header className="bg-indigo-700 text-white sticky top-0 z-10 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="p-2 hover:bg-indigo-600 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-bold text-lg">{language === 'en' ? 'Legal Aid & Rights' : 'சட்ட உதவி மற்றும் உரிமைகள்'}</h1>
            <p className="text-xs opacity-90">{language === 'en' ? 'Know your legal rights' : 'உங்கள் சட்ட உரிமைகள் அறிய'}</p>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="ml-auto p-2 hover:bg-indigo-600 rounded-lg transition text-sm font-medium"
          >
            {language === 'en' ? 'Tamil' : 'English'}
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Phone className="w-5 h-5 text-indigo-600" />
            {language === 'en' ? 'Legal Aid Services' : 'சட்ட உதவி சேவைகள்'}
          </h2>

          <div className="space-y-4">
            {legalServices.map((service, idx) => (
              <div key={idx} className="bg-white border-l-4 border-indigo-500 rounded-lg p-4 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-1">{language === 'en' ? service.title_en : service.title_ta}</h3>
                <a
                  href={`tel:${service.phone}`}
                  className="text-indigo-700 hover:text-indigo-900 font-medium text-sm mb-2 inline-flex items-center gap-1"
                >
                  <Phone className="w-4 h-4" />
                  {service.phone}
                </a>
                <p className="text-xs text-slate-600 mb-2">
                  <span className="font-semibold">{language === 'en' ? 'Address:' : 'முகவரி:'}</span>
                  {' '}
                  {language === 'en' ? service.address_en : service.address_ta}
                </p>
                <p className="text-xs text-slate-600 mb-2">
                  <span className="font-semibold">{language === 'en' ? 'Timings:' : 'நேரம்:'}</span>
                  {' '}
                  {language === 'en' ? service.timings_en : service.timings_ta}
                </p>
                <p className="text-xs bg-indigo-50 p-2 rounded text-slate-700">
                  {language === 'en' ? service.availability_en : service.availability_ta}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-600" />
            {language === 'en' ? 'Know Your Rights' : 'உங்கள் உரிமைகள் அறிய'}
          </h2>

          <div className="space-y-3">
            {rights.map((right, idx) => (
              <div key={idx} className="bg-white border border-indigo-200 rounded-lg p-3">
                <h3 className="font-bold text-slate-900 mb-1 text-sm">
                  {language === 'en' ? right.title_en : right.title_ta}
                </h3>
                <p className="text-sm text-slate-600">
                  {language === 'en' ? right.description_en : right.description_ta}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-purple-50 border border-purple-300 rounded-lg p-4">
          <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-600" />
            {language === 'en' ? 'How to File an FIR' : 'FIR दर्ज करने का तरीका'}
          </h3>

          {processes.map((proc, idx) => (
            <ol key={idx} className="space-y-2">
              {(language === 'en' ? proc.steps_en : proc.steps_ta).map((step, i) => (
                <li key={i} className="text-sm text-slate-700">
                  <span className="font-semibold text-purple-700">{i + 1}.</span> {step}
                </li>
              ))}
            </ol>
          ))}
        </div>
      </main>
    </div>
  )
}
