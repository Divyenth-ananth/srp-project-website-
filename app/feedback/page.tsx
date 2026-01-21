'use client'

import { useState } from 'react'
import { ArrowLeft, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export default function FeedbackPage() {
  const [language, setLanguage] = useState('en')
  const [offlineStatus, setOfflineStatus] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true)

  const googleFormLink = 'https://docs.google.com/forms/d/e/1FAIpQLScklDVxD1RHSPbnyr1k4KTaFgarlhcQwYPYGIXLBRKIjt39sw/viewform'

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-purple-600 text-white sticky top-0 z-10 shadow-md">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link
            href="/"
            className="p-2 hover:bg-purple-500 rounded-lg transition"
            aria-label="Back to home"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">📝 Feedback Form</h1>
            <p className="text-xs opacity-90">
              {language === 'en' ? 'Share your suggestions & grievances' : 'अपने सुझाव और शिकायतें साझा करें'}
            </p>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="p-2 hover:bg-purple-500 rounded-lg transition"
            aria-label="Toggle language"
          >
            🌐
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        {/* Offline Warning */}
        {!offlineStatus && (
          <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4 mb-6 flex gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-900">
                {language === 'en' ? 'You are offline' : 'आप ऑफलाइन हैं'}
              </h3>
              <p className="text-sm text-yellow-800 mt-1">
                {language === 'en'
                  ? 'Connect to the internet to submit your feedback. You can still fill the form below.'
                  : 'अपनी प्रतिक्रिया जमा करने के लिए इंटरनेट से कनेक्ट करें। आप नीचे दिए गए फॉर्म को भर सकते हैं।'}
              </p>
            </div>
          </div>
        )}

        {/* Welcome Section */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
          <h2 className="font-semibold text-slate-900 mb-2">
            {language === 'en' ? 'Your Voice Matters!' : 'आपकी आवाज़ महत्वपूर्ण है!'}
          </h2>
          <p className="text-sm text-slate-700">
            {language === 'en'
              ? 'Help us improve this portal by sharing your feedback, suggestions, or reporting any issues. All feedback is anonymous and will be reviewed by our team.'
              : 'इस पोर्टल को बेहतर बनाने में हमारी मदद करें। सभी प्रतिक्रिया गुमनाम है।'}
          </p>
        </div>

        {/* Feedback Categories */}
        <div className="mb-6">
          <h3 className="font-bold text-slate-900 mb-3">
            {language === 'en' ? 'Types of Feedback' : 'प्रतिक्रिया के प्रकार'}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { emoji: '💡', title_en: 'Suggestions', title_ta: 'सुझाव' },
              { emoji: '⚠️', title_en: 'Bug Reports', title_ta: 'बग रिपोर्ट' },
              { emoji: '😍', title_en: 'Appreciation', title_ta: 'प्रशंसा' },
              { emoji: '📢', title_en: 'General Feedback', title_ta: 'सामान्य प्रतिक्रिया' }
            ].map((type, idx) => (
              <div
                key={idx}
                className="bg-white border border-purple-200 rounded-lg p-3 text-center hover:bg-purple-50 transition"
              >
                <div className="text-2xl mb-2">{type.emoji}</div>
                <p className="text-sm font-medium text-slate-900">
                  {language === 'en' ? type.title_en : type.title_ta}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Google Form Embed */}
        <div className="mb-6">
          <h3 className="font-bold text-slate-900 mb-3">
            {language === 'en' ? 'Share Your Feedback' : 'अपनी प्रतिक्रिया साझा करें'}
          </h3>

          {/* Embedded Form (Note: In production, use iframe) */}
          <div className="bg-white border border-slate-300 rounded-lg p-4">
            <p className="text-sm text-slate-700 mb-4">
              {language === 'en'
                ? 'Please fill out the form below to share your feedback. Your responses help us serve you better.'
                : 'कृपया अपनी प्रतिक्रिया साझा करने के लिए नीचे दिया गया फॉर्म भरें।'}
            </p>

            {/* Simple Feedback Form */}
            <form className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  {language === 'en' ? 'Name (Optional)' : 'नाम (वैकल्पिक)'}
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder={language === 'en' ? 'Your name' : 'आपका नाम'}
                />
              </div>

              {/* Contact */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  {language === 'en' ? 'Contact Number (Optional)' : 'संपर्क नंबर (वैकल्पिक)'}
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="+91 XXXXXXXXXX"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  {language === 'en' ? 'Feedback Type' : 'प्रतिक्रिया प्रकार'}
                </label>
                <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option>{language === 'en' ? 'Select a category' : 'एक श्रेणी चुनें'}</option>
                  <option>{language === 'en' ? 'Suggestion' : 'सुझाव'}</option>
                  <option>{language === 'en' ? 'Bug Report' : 'बग रिपोर्ट'}</option>
                  <option>{language === 'en' ? 'Appreciation' : 'प्रशंसा'}</option>
                  <option>{language === 'en' ? 'Other' : 'अन्य'}</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  {language === 'en' ? 'Your Feedback' : 'आपकी प्रतिक्रिया'}
                </label>
                <textarea
                  rows={5}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder={language === 'en' ? 'Please share your feedback...' : 'कृपया अपनी प्रतिक्रिया साझा करें...'}
                />
              </div>

              {/* Submit Button */}
              <button
                type="button"
                disabled={!offlineStatus}
                onClick={() => {
                  if (offlineStatus) {
                    window.open(googleFormLink, '_blank')
                  }
                }}
                className={`w-full py-3 rounded-lg font-medium transition ${
                  offlineStatus
                    ? 'bg-purple-600 hover:bg-purple-700 text-white cursor-pointer'
                    : 'bg-slate-300 text-slate-600 cursor-not-allowed'
                }`}
              >
                {language === 'en' ? '📤 Submit Feedback' : '📤 प्रतिक्रिया जमा करें'}
              </button>
            </form>

            <p className="text-xs text-slate-600 mt-4 text-center">
              {language === 'en'
                ? '✓ Your feedback is anonymous and secure'
                : '✓ आपकी प्रतिक्रिया गुमनाम और सुरक्षित है'}
            </p>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="bg-slate-100 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-slate-900 mb-3">
            {language === 'en' ? 'Other Ways to Share Feedback' : 'प्रतिक्रिया साझा करने के अन्य तरीके'}
          </h3>
          <div className="space-y-2 text-sm">
            <p>📧 {language === 'en' ? 'Email: feedback@digitalhub.in' : 'ईमेल: feedback@digitalhub.in'}</p>
            <p>📞 {language === 'en' ? 'Call: +91-44-2722-XXXX' : 'कॉल करें: +91-44-2722-XXXX'}</p>
            <p>💬 {language === 'en' ? 'WhatsApp: Share via community group' : 'WhatsApp: सामुदायिक समूह के माध्यम से साझा करें'}</p>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="mb-6">
          <Link
            href="/"
            className="w-full block text-center py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition"
          >
            {language === 'en' ? '← Back to Home' : '← घर वापस जाएँ'}
          </Link>
        </div>
      </main>
    </div>
  )
}
