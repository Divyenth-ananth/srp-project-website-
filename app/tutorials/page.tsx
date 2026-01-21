'use client'

import { useState } from 'react'
import { ArrowLeft, Play, ChevronDown } from 'lucide-react'
import Link from 'next/link'

export default function TutorialsPage() {
  const [language, setLanguage] = useState('en')
  const [expandedModule, setExpandedModule] = useState<string | null>(null)

  const modules = [
    {
      id: 'ration',
      title_en: 'How to Apply for Ration Card',
      title_ta: 'राशन कार्ड के लिए आवेदन करना',
      icon: '🎓',
      steps_en: [
        'Visit your nearest TNSAP office with required documents',
        'Fill the application form (Form A)',
        'Provide photo ID and residence proof',
        'Submit proof of income',
        'Get your acknowledgment receipt',
        'Collect ration card within 30-45 days'
      ],
      steps_ta: [
        'आवश्यक दस्तावेजों के साथ निकटतम TNSAP कार्यालय जाएं',
        'आवेदन फॉर्म (फॉर्म A) भरें',
        'फोटो ID और निवास प्रमाण प्रदान करें',
        'आय का प्रमाण जमा करें',
        'अपनी स्वीकृति रसीद प्राप्त करें',
        '30-45 दिनों के भीतर राशन कार्ड एकत्र करें'
      ],
      documents_en: ['Aadhaar Card', 'Address Proof', 'Photo ID', 'Income Certificate'],
      documents_ta: ['आधार कार्ड', 'पता प्रमाण', 'फोटो ID', 'आय प्रमाणपत्र']
    },
    {
      id: 'scholarship',
      title_en: 'How to Apply for Scholarship',
      title_ta: 'छात्रवृत्ति के लिए आवेदन करना',
      icon: '🎓',
      steps_en: [
        'Visit scholarships.gov.in',
        'Create an account with your email',
        'Select the appropriate scholarship scheme',
        'Fill in personal and academic details',
        'Upload required documents (marks sheet, income certificate)',
        'Submit the application',
        'Track application status online'
      ],
      steps_ta: [
        'scholarships.gov.in पर जाएं',
        'अपने ईमेल से खाता बनाएं',
        'उपयुक्त छात्रवृत्ति योजना चुनें',
        'व्यक्तिगत और शैक्षणिक विवरण भरें',
        'आवश्यक दस्तावेज़ अपलोड करें',
        'आवेदन जमा करें',
        'ऑनलाइन आवेदन स्थिति ट्रैक करें'
      ],
      documents_en: ['Admit Card', 'Marks Sheet', 'Income Certificate', 'Bank Account Details'],
      documents_ta: ['प्रवेश पत्र', 'अंकपत्र', 'आय प्रमाणपत्र', 'बैंक खाता विवरण']
    },
    {
      id: 'ayushman',
      title_en: 'How to Register for Ayushman Bharat',
      title_ta: 'आयुष्मान भारत के लिए पंजीकरण',
      icon: '🏥',
      steps_en: [
        'Visit empanelledhospitals.pmjay.gov.in',
        'Click on Find Hospital',
        'Search for hospitals near you',
        'Check your eligibility using Aadhar/BPL',
        'Prepare required documents',
        'Visit empanelled hospital with documents',
        'Complete registration at hospital counter',
        'Receive your PMJAY card'
      ],
      steps_ta: [
        'empanelledhospitals.pmjay.gov.in पर जाएं',
        'अस्पताल खोजें पर क्लिक करें',
        'आपके पास के अस्पतालों की खोज करें',
        'Aadhar/BPL का उपयोग करके पात्रता की जांच करें',
        'आवश्यक दस्तावेज़ तैयार करें',
        'दस्तावेज़ों के साथ अस्पताल जाएं',
        'अस्पताल काउंटर पर पंजीकरण पूरा करें',
        'अपना PMJAY कार्ड प्राप्त करें'
      ],
      documents_en: ['Aadhar Card', 'BPL Certificate/NFSA card', 'Address Proof', 'Photo'],
      documents_ta: ['आधार कार्ड', 'BPL प्रमाणपत्र/NFSA कार्ड', 'पता प्रमाण', 'फोटो']
    },
    {
      id: 'bank',
      title_en: 'How to Open a Bank Account',
      title_ta: 'बैंक खाता खोलना',
      icon: '🏦',
      steps_en: [
        'Choose a bank near you',
        'Collect required documents',
        'Fill the account opening form',
        'Submit KYC documents (ID and address proof)',
        'Deposit minimum opening balance',
        'Receive your account details',
        'Get passbook and debit card in few days'
      ],
      steps_ta: [
        'अपने पास एक बैंक चुनें',
        'आवश्यक दस्तावेज़ एकत्र करें',
        'खाता खोलने का फॉर्म भरें',
        'KYC दस्तावेज़ जमा करें',
        'न्यूनतम जमा राशि जमा करें',
        'अपना खाता विवरण प्राप्त करें',
        'कुछ दिनों में पासबुक और डेबिट कार्ड प्राप्त करें'
      ],
      documents_en: ['Photo ID (Aadhar/PAN)', 'Address Proof', 'Phone Number', 'Email'],
      documents_ta: ['फोटो ID', 'पता प्रमाण', 'फोन नंबर', 'ईमेल']
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-amber-600 text-white sticky top-0 z-10 shadow-md">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link
            href="/"
            className="p-2 hover:bg-amber-500 rounded-lg transition"
            aria-label="Back to home"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">🎓 Learning Modules</h1>
            <p className="text-xs opacity-90">
              {language === 'en' ? 'Step-by-step guides and tutorials' : 'चरण-दर-चरण मार्गदर्शन'}
            </p>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="p-2 hover:bg-amber-500 rounded-lg transition"
            aria-label="Toggle language"
          >
            🌐
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        {/* Welcome Section */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
          <h2 className="font-semibold text-slate-900 mb-2">
            {language === 'en' ? 'Digital Literacy Modules' : 'डिजिटल साक्षरता मॉड्यूल'}
          </h2>
          <p className="text-sm text-slate-700">
            {language === 'en'
              ? 'Learn how to complete important tasks step-by-step. These guides make government services easy to access.'
              : 'महत्वपूर्ण कार्य पूरा करने के तरीके सीखें। ये मार्गदर्शन सरकारी सेवाओं तक पहुंचना आसान बनाता है।'}
          </p>
        </div>

        {/* Learning Modules */}
        <div className="space-y-3 mb-6">
          {modules.map((module) => (
            <div
              key={module.id}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
            >
              {/* Module Header */}
              <button
                onClick={() => setExpandedModule(expandedModule === module.id ? null : module.id)}
                className="w-full px-4 py-4 flex items-center justify-between hover:bg-slate-50 transition"
              >
                <div className="flex items-start gap-3 flex-1 text-left">
                  <span className="text-3xl">{module.icon}</span>
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {language === 'en' ? module.title_en : module.title_ta}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {language === 'en'
                        ? `${module.steps_en.length} steps`
                        : `${module.steps_ta.length} चरण`}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 flex-shrink-0 transition transform ${
                    expandedModule === module.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Expanded Content */}
              {expandedModule === module.id && (
                <div className="bg-slate-50 border-t border-slate-200 px-4 py-4 space-y-4">
                  {/* Steps */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">
                      {language === 'en' ? '📋 Steps to Follow' : '📋 अनुसरण करने के चरण'}
                    </h4>
                    <ol className="space-y-2">
                      {(language === 'en' ? module.steps_en : module.steps_ta).map((step, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="flex-shrink-0 w-6 h-6 bg-amber-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {idx + 1}
                          </span>
                          <span className="text-sm text-slate-700 pt-0.5">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Required Documents */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">
                      {language === 'en' ? '📄 Required Documents' : '📄 आवश्यक दस्तावेज़'}
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {(language === 'en' ? module.documents_en : module.documents_ta).map((doc, idx) => (
                        <div key={idx} className="bg-white border border-amber-200 rounded p-2 text-sm text-slate-700">
                          ✓ {doc}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tips */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                    <p className="text-sm text-slate-700">
                      <span className="font-semibold">💡 {language === 'en' ? 'Tip: ' : 'टिप्पणी: '}</span>
                      {language === 'en'
                        ? 'Keep original documents with you when visiting offices. Make copies for submission.'
                        : 'कार्यालयों में जाते समय मूल दस्तावेज़ अपने पास रखें। जमा करने के लिए कॉपी बनाएं।'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* General Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-slate-900 mb-3">
            {language === 'en' ? 'General Tips' : 'सामान्य सुझाव'}
          </h3>
          <ul className="text-sm text-slate-700 space-y-2">
            <li>✓ {language === 'en' ? 'Always carry original documents' : 'हमेशा मूल दस्तावेज़ ले जाएं'}</li>
            <li>✓ {language === 'en' ? 'Keep copies for your records' : 'अपने रिकॉर्ड के लिए कॉपी रखें'}</li>
            <li>✓ {language === 'en' ? 'Ask office staff for help if unsure' : 'यदि अनिश्चित हैं तो कार्यालय कर्मचारियों से मदद माँगें'}</li>
            <li>✓ {language === 'en' ? 'Get receipts and acknowledgment slips' : 'रसीदें और स्वीकृति पर्ची प्राप्त करें'}</li>
            <li>✓ {language === 'en' ? 'Note down reference numbers for tracking' : 'ट्रैकिंग के लिए संदर्भ संख्या नोट करें'}</li>
          </ul>
        </div>

        {/* Footer Navigation */}
        <div className="mb-6">
          <Link
            href="/"
            className="w-full block text-center py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition"
          >
            {language === 'en' ? '← Back to Home' : '← घर वापस जाएँ'}
          </Link>
        </div>
      </main>
    </div>
  )
}
