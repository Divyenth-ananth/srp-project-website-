'use client'

import { useState } from 'react'
import { Phone, ExternalLink, Briefcase, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function SkillsJobsHub() {
  const [language, setLanguage] = useState('en')

  const programs = [
    {
      name_en: 'Naan Mudhalvan Scheme',
      name_ta: 'நான் முதல்வன் திட்டம்',
      description_en: 'Free skill development training in IT, manufacturing, hospitality for youth',
      description_ta: 'IT, உற्पादन, आतिथ्य में युवाओं के लिए नि: शुल्क कौशल विकास प्रशिक्षण',
      duration_en: '3-6 months',
      duration_ta: '3-6 महीने',
      eligibility_en: 'Age 18-35, school dropouts or unemployed youth',
      eligibility_ta: '18-35 वर्ष, स्कूल छोड़ने वाले या बेरोजगार युवा',
      link: 'https://naanmudhalvan.tn.gov.in'
    },
    {
      name_en: 'ITI (Industrial Training Institute)',
      name_ta: 'ITI (औद्योगिक प्रशिक्षण संस्थान)',
      description_en: 'Vocational training in welding, electrical, mechanics, plumbing',
      description_ta: 'वेल्डिंग, विद्युत, मैकेनिक्स, नलसाजी में व्यावसायिक प्रशिक्षण',
      duration_en: '6 months - 2 years',
      duration_ta: '6 महीने - 2 साल',
      eligibility_en: 'Class 8-12 pass, minimum age 14 years',
      eligibility_ta: 'कक्षा 8-12 पास, न्यूनतम आयु 14 वर्ष',
      link: 'https://www.ncvtmis.gov.in/Pages/Home.aspx'
    },
    {
      name_en: 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY)',
      name_ta: 'प्रधान मंत्री कौशल विकास योजना (PMKVY)',
      description_en: 'Short-term training courses with job placements and certificates',
      description_ta: 'नौकरी प्लेसमेंट और प्रमाणपत्र के साथ अल्पकालीन प्रशिक्षण पाठ्यक्रम',
      duration_en: 'Variable (1-4 weeks)',
      duration_ta: 'चर (1-4 सप्ताह)',
      eligibility_en: 'Age 15+, no educational qualification required',
      eligibility_ta: '15+ आयु, कोई शैक्षणिक योग्यता आवश्यक नहीं',
      link: 'https://www.msde.gov.in/offerings/schemes-and-services/details/pradhan-mantri-kaushal-vikas-yojana-4-0-pmkvy-4-0-2021-ITO3ATMtQWa'
    },
    {
      name_en: 'National Apprenticeship Promotion Scheme',
      name_ta: 'राष्ट्रीय शिक्षुता संवर्धन योजना',
      description_en: 'Earn while you learn in registered industries and factories',
      description_ta: 'पंजीकृत उद्योगों और कारखानों में सीखते समय कमाएं',
      duration_en: '6 months - 3 years',
      duration_ta: '6 महीने - 3 साल',
      eligibility_en: 'Class 5-12 pass, age 15-35',
      eligibility_ta: 'कक्षा 5-12 पास, आयु 15-35',
      link: 'https://apprenticeshipindia.org'
    }
  ]

  const jobResources = [
    {
      platform_en: 'National Career Service Portal',
      platform_ta: 'राष्ट्रीय करियर सेवा पोर्टल',
      description_en: 'Government job portal with job listings, salary surveys, career guidance',
      description_ta: 'नौकरी सूचियों, वेतन सर्वेक्षण, करियर मार्गदर्शन के साथ सरकारी नौकरी पोर्टल',
      link: 'https://www.ncs.gov.in',
      icon: '💼'
    },
    {
      platform_en: 'Tamil Nadu e-Governance Jobs',
      platform_ta: 'தமிழ்நாடு e-Governance வேலைகள்',
      description_en: 'Government job notifications for TN state positions',
      description_ta: 'TN राज्य पदों के लिए सरकारी नौकरी अधिसूचना',
      link: 'https://www.tnpsc.gov.in',
      icon: '📋'
    },
    {
      platform_en: 'LinkedIn',
      platform_ta: 'LinkedIn',
      description_en: 'Private sector jobs, internships, networking for professionals',
      description_ta: 'निजी क्षेत्र की नौकरियां, इंटर्नशिप, पेशेवरों के लिए नेटवर्किंग',
      link: 'https://www.linkedin.com',
      icon: '🔗'
    },
    {
      platform_en: 'Indeed.com',
      platform_ta: 'Indeed.com',
      description_en: 'Global job search engine with local job postings',
      description_ta: 'स्थानीय नौकरी पोस्टिंग के साथ विश्वव्यापी नौकरी खोज इंजन',
      link: 'https://www.indeed.com',
      icon: '🌐'
    }
  ]

  const trainingCenters = [
    {
      center_en: 'Government ITI Kanchipuram',
      center_ta: 'அரசு ITI கஞ்சிபுरम्',
      phone: '+91-44-2722-4500',
      courses_en: 'Electrical, Mechanical, Welding, Plumbing',
      courses_ta: 'विद्युत, मैकेनिकल, वेल्डिंग, नलसाजी'
    },
    {
      center_en: 'Naan Mudhalvan Training Center',
      center_ta: 'நான் முதல்வன் பயிற்சி மையம்',
      phone: '+91-44-2722-5600',
      courses_en: 'IT, Manufacturing, Retail, Hospitality',
      courses_ta: 'IT, उत्पादन, खुदरा, आतिथ्य'
    }
  ]

  return (
    <div className="min-h-screen bg-purple-50">
      <header className="bg-purple-700 text-white sticky top-0 z-10 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="p-2 hover:bg-purple-600 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-bold text-lg">{language === 'en' ? 'Skills & Jobs' : 'कौशल और नौकरियां'}</h1>
            <p className="text-xs opacity-90">{language === 'en' ? 'Training & opportunities' : 'प्रशिक्षण और अवसर'}</p>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="ml-auto p-2 hover:bg-purple-600 rounded-lg transition text-sm font-medium"
          >
            {language === 'en' ? 'Tamil' : 'English'}
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Skill Development Programs' : 'कौशल विकास कार्यक्रम'}
          </h2>

          <div className="space-y-4">
            {programs.map((prog, idx) => (
              <div key={idx} className="bg-white border-l-4 border-purple-500 rounded-lg p-4 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-1">
                  {language === 'en' ? prog.name_en : prog.name_ta}
                </h3>
                <p className="text-sm text-slate-600 mb-3">
                  {language === 'en' ? prog.description_en : prog.description_ta}
                </p>

                <div className="bg-purple-50 rounded p-2 mb-3 text-xs text-slate-700 space-y-1">
                  <p>
                    <span className="font-semibold">{language === 'en' ? 'Duration:' : 'अवधि:'}</span>
                    {' '}
                    {language === 'en' ? prog.duration_en : prog.duration_ta}
                  </p>
                  <p>
                    <span className="font-semibold">{language === 'en' ? 'Eligibility:' : 'पात्रता:'}</span>
                    {' '}
                    {language === 'en' ? prog.eligibility_en : prog.eligibility_ta}
                  </p>
                </div>

                <a
                  href={prog.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-700 hover:text-purple-900 font-medium text-sm inline-flex items-center gap-1"
                >
                  {language === 'en' ? 'Learn More' : 'अधिक जानें'}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-purple-600" />
            {language === 'en' ? 'Job Search Resources' : 'नौकरी खोज संसाधन'}
          </h2>

          <div className="space-y-3">
            {jobResources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white border border-purple-300 rounded-lg p-4 hover:shadow-md hover:border-purple-500 transition"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{resource.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 mb-1">
                      {language === 'en' ? resource.platform_en : resource.platform_ta}
                    </h3>
                    <p className="text-sm text-slate-600 mb-2">
                      {language === 'en' ? resource.description_en : resource.description_ta}
                    </p>
                    <div className="flex items-center gap-1 text-purple-600 text-xs font-medium">
                      {language === 'en' ? 'Visit' : 'दौरा'} <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Local Training Centers' : 'स्थानीय प्रशिक्षण केंद्र'}
          </h2>

          <div className="space-y-3">
            {trainingCenters.map((center, idx) => (
              <div key={idx} className="bg-white border border-purple-200 rounded-lg p-4">
                <h3 className="font-bold text-slate-900 mb-2">
                  {language === 'en' ? center.center_en : center.center_ta}
                </h3>
                <a
                  href={`tel:${center.phone}`}
                  className="flex items-center gap-2 text-purple-700 hover:text-purple-900 font-medium text-sm mb-2"
                >
                  <Phone className="w-4 h-4" />
                  {center.phone}
                </a>
                <p className="text-sm text-slate-600">
                  <span className="font-semibold">{language === 'en' ? 'Courses:' : 'पाठ्यक्रम:'}</span>
                  {' '}
                  {language === 'en' ? center.courses_en : center.courses_ta}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-indigo-50 border border-indigo-300 rounded-lg p-4">
          <h3 className="font-bold text-slate-900 mb-3">
            {language === 'en' ? 'Getting Started' : 'शुरुआत करना'}
          </h3>
          <ol className="text-sm text-slate-700 space-y-2">
            <li>
              <span className="font-semibold text-indigo-700">1.</span>{' '}
              {language === 'en'
                ? 'Choose a skill based on your interests and market demand'
                : 'अपनी रुचि और बाजार की मांग के आधार पर एक कौशल चुनें'}
            </li>
            <li>
              <span className="font-semibold text-indigo-700">2.</span>{' '}
              {language === 'en' ? 'Check eligibility and enrollment dates' : 'पात्रता और नामांकन की तारीखें जांचें'}
            </li>
            <li>
              <span className="font-semibold text-indigo-700">3.</span>{' '}
              {language === 'en'
                ? 'Apply online or visit training center directly'
                : 'ऑनलाइन आवेदन करें या प्रशिक्षण केंद्र में सीधे जाएं'}
            </li>
            <li>
              <span className="font-semibold text-indigo-700">4.</span>{' '}
              {language === 'en'
                ? 'Complete training and get certified for job placements'
                : 'प्रशिक्षण पूरा करें और नौकरी प्लेसमेंट के लिए प्रमाणित हों'}
            </li>
          </ol>
        </div>
      </main>
    </div>
  )
}
