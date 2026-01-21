'use client'

import { useState } from 'react'
import { ArrowLeft, MapPin, Phone, Globe } from 'lucide-react'
import Link from 'next/link'

export default function EducationPage() {
  const [language, setLanguage] = useState('en')

  const institutions = [
    {
      name_en: 'Kanchipuram Government High School',
      name_ta: 'கஞ்சிபுரம் அரசு உயர்நிலைப் பள்ளி',
      type_en: 'Government School (Class I-X)',
      type_ta: 'அரசு பள்ளி (வகுப்பு I-X)',
      address_en: 'Main Bazaar, Kanchipuram',
      address_ta: 'முக்கிய பாஜாரு, கஞ்சிபுரம்',
      phone: '+91-44-2722-3456',
      website: 'https://tnschools.gov.in/welcome'
    },
    {
      name_en: 'Kanchipuram Government College',
      name_ta: 'கஞ்சிபுரம் அரசு கல்லூரி',
      type_en: 'Higher Education (Undergraduate)',
      type_ta: 'உயர் கல்வி (பட்டயம்)',
      address_en: 'College Road, Kanchipuram',
      address_ta: 'கல்லூரி சாலை, கஞ்சிபுரம்',
      phone: '+91-44-2722-7890',
      website: 'https://tndce.tn.gov.in/'
    }
  ]

  const resources = [
    {
      title_en: 'National Scholarship Scheme',
      title_ta: 'தேசிய छात्रवृत्ति योजना',
      description_en: 'Merit-based scholarships for SC/ST/OBC students, Girls education support',
      description_ta: 'SC/ST/OBC மாணவர்களுக்கான योग्यता-धारித छात्रवृत्तி, மகள் கல்வி அதிகார',
      link: 'https://scholarships.gov.in'
    },
    {
      title_en: 'Post-Matric Scholarship',
      title_ta: 'பிந்தைய ஆக்கம் छात्रवृत्ति',
      description_en: 'Financial assistance for SC/ST students pursuing higher education',
      description_ta: 'उच்ச கல்வியை வடிவமைப்பது வழியாகும் SC/ST மாணவர்களுக்கான ஆர்த்திக்குறிப்பு',
      link: 'https://ssp24-25.tnega.org/students/index.html'
    },
    {
      title_en: 'SWAYAM - Free Online Courses',
      title_ta: 'SWAYAM - நிஃற்று ஒன்லைன் பாடங்கள்',
      description_en: 'Access free courses from top Indian universities, NPTEL, IITX programs',
      description_ta: 'முதல் இந்திய வெளியிற்கு விஶ்வப்பல்ளிகளிலிருந்து நிஃற்று பாடங்கள் அணுகுவது, NPTEL, IITX பாடங்கள்',
      link: 'https://swayam.gov.in'
    },
    {
      title_en: 'National Apprenticeship Scheme',
      title_ta: 'தேசிய அப்ரென்டிசிப் யோசனா',
      description_en: 'Earn while you learn, skill development with industry partnerships',
      description_ta: 'செய்து செய்து வாழ்வது, உதுப்பு வேலை தொகுப்புகளை கொண்ட கௌலிக விகாசம்',
      link: 'https://apprenticeshipindia.org'
    },
    {
      title_en: 'DIKSHA Platform - Digital Literacy',
      title_ta: 'DIKSHA Platform - திருத்தப்பட்ட தகவல்',
      description_en: 'Free digital literacy & foundational learning resources for all',
      description_ta: 'அனைவருக்கும் நிஃற்று திருத்தப்பட்ட தகவல் மற்றும் பொருள் கற்றல் பொருட்கள்',
      link: 'https://diksha.gov.in'
    },
    {
      title_en: 'e-Pathshala - Digital Library',
      title_ta: 'e-Pathshala - திருத்தப்பட்ட புத்தகாலயம்',
      description_en: 'Free educational e-books, audiobooks, and learning materials in multiple languages',
      description_ta: 'வேறு மொழிகளில் உள்ள நிஃற்று கல்வியான ஈ-புத்தகங்கள், அடியோ புத்தகங்கள் மற்றும் கற்றல் பொருட்கள்',
      link: 'https://epathshala.nic.in/'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-green-600 text-white sticky top-0 z-10 shadow-md">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link
            href="/"
            className="p-2 hover:bg-green-500 rounded-lg transition"
            aria-label="Back to home"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">📚 Education Resources</h1>
            <p className="text-xs opacity-90">
              {language === 'en' ? 'Schools & learning opportunities' : 'பாடங்கள் மற்றும் கல்வி அனுமதிகள்'}
            </p>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="p-2 hover:bg-green-500 rounded-lg transition"
            aria-label="Toggle language"
          >
            🌐
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        {/* Educational Institutions */}
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Local Schools & Colleges' : 'தொங்குதல் பாடங்கள் மற்றும் கல்லூரிகள்'}
          </h2>

          <div className="space-y-4">
            {institutions.map((inst, idx) => (
              <div key={idx} className="bg-white border border-green-200 rounded-lg p-4 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">
                  {language === 'en' ? inst.name_en : inst.name_ta}
                </h3>
                <p className="text-sm text-slate-600 mb-3">
                  {language === 'en' ? inst.type_en : inst.type_ta}
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-600" />
                    <span className="text-slate-700">{language === 'en' ? inst.address_en : inst.address_ta}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-green-600" />
                    <a href={`tel:${inst.phone}`} className="text-green-600 hover:underline">
                      {inst.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-green-600" />
                    <a href={inst.website} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline text-xs">
                      {language === 'en' ? 'Visit Website' : 'வெலியாற்று வலைப்படையை வருக'}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Educational Resources */}
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Scholarships & Programs' : 'छात्रवृत्ति और कार्यक्रम'}
          </h2>

          <div className="space-y-3">
            {resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white border border-green-200 rounded-lg p-4 hover:shadow-md hover:border-green-400 transition"
              >
                <h3 className="font-bold text-slate-900 mb-1">
                  {language === 'en' ? resource.title_en : resource.title_ta}
                </h3>
                <p className="text-sm text-slate-600 mb-3">
                  {language === 'en' ? resource.description_en : resource.description_ta}
                </p>
                <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                  {language === 'en' ? 'Learn More' : 'அधிக வலுவான விவரங்களை அறிவு'}
                  <span>→</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Admission Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-slate-900 mb-3">
            {language === 'en' ? 'Tips for Admission' : 'प्रवेश के लिए सुझाव'}
          </h3>
          <ul className="text-sm text-slate-700 space-y-2">
            <li>• {language === 'en' ? 'Check age eligibility and academic requirements' : 'ஆயு பாதிரத்து மற்றும் ஶாரிஷ்டன ஆவணமான தேவைகளை சரிபார்க்கவும்'}</li>
            <li>• {language === 'en' ? 'Gather required documents (birth certificate, mark sheet, ID)' : 'ஒருங்கிய வாக்கியங்களை ஏற்றுக்கொள்ளவும் (பிறந்த சான்றியல், மாதாந்தை கட்டுப்பாட்டு வலைப்படை, ஐடி)'}</li>
            <li>• {language === 'en' ? 'Register online on school/college portal' : 'கல்லூரி பொருட்கள் வலைப்படையில் இணைய பதிவு செய்கவும்'}</li>
            <li>• {language === 'en' ? 'Attend interview and entrance exams if required' : 'தேவையான வழிவாக உரை பேராள மற்றும் பொது பேராள போட்டு செய்கவும்'}</li>
          </ul>
        </div>

        {/* Online Career Resources */}
        <div className="mb-6">
          <h2 className="font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Career & Skill Resources' : 'கருத்து மற்றும் கௌலிக விவரங்கள்'}
          </h2>

          <div className="space-y-3">
            {[
              {
                title_en: 'Ministry of Skill Development',
                title_ta: 'கௌலிக விகாசம் மானவர் அமைப்பு',
                description_en: 'Official portal for vocational training programs and skill certification',
                description_ta: 'வெற்றி பெறுவும் கௌலிக விகாசம் மற்றும் கௌலிக விதிவாட்டு பொருட்கள்',
                link: 'https://www.msde.gov.in'
              },
              {
                title_en: 'National Career Service Portal',
                title_ta: 'தேசிய கருத்து வலைப்படை பொருட்கள்',
                description_en: 'Job listings, career guidance, skill assessment tools',
                description_ta: 'பொருட்கள் மற்றும் கௌலிக விகாசம் மானவர் அமைப்பு',
                link: 'https://www.ncs.gov.in'
              },
              {
                title_en: 'Coursera & edX Online',
                title_ta: 'Coursera & edX Online',
                description_en: 'Free/paid courses from top universities (need credit card for some)',
                description_ta: 'Free/paid courses from top universities (need credit card for some)',
                link: 'https://www.coursera.org'
              }
            ].map((resource, idx) => (
              <a
                key={idx}
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white border border-green-200 rounded-lg p-4 hover:shadow-md hover:border-green-400 transition"
              >
                <h3 className="font-bold text-slate-900 mb-1">
                  {language === 'en' ? resource.title_en : resource.title_ta}
                </h3>
                <p className="text-sm text-slate-600 mb-3">
                  {language === 'en' ? resource.description_en : resource.description_ta}
                </p>
                <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                  {language === 'en' ? 'Visit' : 'தொகுதல் பாடங்கள் மற்றும் கல்லூரிகள்'}
                  <span>→</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="mb-6">
          <Link
            href="/"
            className="w-full block text-center py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition"
          >
            {language === 'en' ? '← Back to Home' : '← வெலியாற்று கல்வி'}
          </Link>
        </div>
      </main>
    </div>
  )
}
