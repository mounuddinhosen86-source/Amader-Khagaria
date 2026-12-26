import { type FormEvent, useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { submitContactMessage } from '../../lib/firestoreService';
import { type AppConfig, isValidHttpsUrl, type Language } from '../../types/app';

interface ContactPageProps {
  config: AppConfig;
  lang: Language;
}

export function ContactPage({ config, lang }: ContactPageProps) {
  const isBn = lang === 'bn';
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSent(false);

    if (senderName.trim().length < 2) {
      setError(isBn ? 'আপনার নাম লিখুন।' : 'Please enter your name.');
      return;
    }
    if (senderContact.trim().length < 3) {
      setError(isBn ? 'ইমেইল বা মোবাইল নম্বর লিখুন।' : 'Please enter a valid email or phone number.');
      return;
    }
    if (subject.trim().length < 2) {
      setError(isBn ? 'বার্তার বিষয় লিখুন।' : 'Please enter a subject.');
      return;
    }
    if (message.trim().length < 5) {
      setError(isBn ? 'আপনার বার্তা বিস্তারিত লিখুন।' : 'Please write your message.');
      return;
    }

    setSubmitting(true);
    try {
      await submitContactMessage({
        senderName,
        senderContact,
        subject,
        message,
      });
      setSenderName('');
      setSenderContact('');
      setSubject('');
      setMessage('');
      setSent(true);
    } catch {
      setError(
        isBn
          ? 'বার্তা পাঠানো যায়নি। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।'
          : 'Could not send message. Please try again shortly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const hasFacebook = Boolean(config.facebookUrl && isValidHttpsUrl(config.facebookUrl));

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
          {isBn ? 'সহায়তা ও মতামত' : 'Support & Feedback'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F14] dark:text-[#F0F7F3]">
          {isBn ? 'আমাদের সাথে যোগাযোগ করুন' : 'Contact Us'}
        </h1>
        <p className="text-base text-[#445F50] dark:text-[#A3BEB0]">
          {isBn
            ? 'অ্যাপ সম্পর্কে প্রশ্ন, নতুন তথ্য সংযোজনের অনুরোধ বা যেকোনো মতামত সরাসরি পাঠান।'
            : 'Send questions about the APK, suggestions for local listings, or bug reports directly to our team.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-4 rounded-3xl border border-[#DCE8E0] dark:border-[#1E352A] bg-[#F5F9F6] dark:bg-[#0E1A13] p-6 sm:p-7">
          <h2 className="text-lg font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
            {isBn ? 'যোগাযোগের তথ্য' : 'Contact Information'}
          </h2>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-1 text-[#065F46] dark:text-[#34D399] shrink-0" />
              <div>
                <p className="font-semibold text-[#102018] dark:text-[#EAF3ED]">
                  {isBn ? 'এলাকা / ঠিকানা' : 'Location'}
                </p>
                <p className="text-[#4B6658] dark:text-[#96B2A3]">
                  {isBn ? config.contactAddressBn : config.contactAddressEn}
                </p>
              </div>
            </div>

            {config.contactEmail && (
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 text-[#065F46] dark:text-[#34D399] shrink-0" />
                <div>
                  <p className="font-semibold text-[#102018] dark:text-[#EAF3ED]">
                    {isBn ? 'ইমেইল' : 'Email'}
                  </p>
                  <a
                    href={`mailto:${config.contactEmail}`}
                    className="text-[#065F46] dark:text-[#6EE7B7] hover:underline break-all"
                  >
                    {config.contactEmail}
                  </a>
                </div>
              </div>
            )}

            {config.contactPhone && (
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 text-[#065F46] dark:text-[#34D399] shrink-0" />
                <div>
                  <p className="font-semibold text-[#102018] dark:text-[#EAF3ED]">
                    {isBn ? 'ফোন' : 'Phone'}
                  </p>
                  <a
                    href={`tel:${config.contactPhone}`}
                    className="text-[#065F46] dark:text-[#6EE7B7] hover:underline font-mono-tabular"
                  >
                    {config.contactPhone}
                  </a>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 mt-1 text-[#065F46] dark:text-[#34D399] shrink-0" />
              <div>
                <p className="font-semibold text-[#102018] dark:text-[#EAF3ED]">
                  {isBn ? 'সহায়তার সময়' : 'Support Hours'}
                </p>
                <p className="text-[#4B6658] dark:text-[#96B2A3]">
                  {isBn ? config.supportHoursBn : config.supportHoursEn}
                </p>
              </div>
            </div>

            {hasFacebook && (
              <a
                href={config.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#13241B] border border-[#CFDED5] dark:border-[#244032] text-sm font-semibold text-[#065F46] dark:text-[#6EE7B7] hover:border-[#065F46] transition-colors"
              >
                <span>{isBn ? 'অফিসিয়াল ফেসবুক পেজ' : 'Official Facebook Page'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-3xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-6 sm:p-8 space-y-5"
        >
          <h2 className="text-lg font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
            {isBn ? 'সরাসরি বার্তা পাঠান' : 'Send a Message'}
          </h2>

          {sent && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-4 flex items-start gap-2.5 text-sm text-emerald-900 dark:text-emerald-100">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-700 dark:text-emerald-400" />
              <p>
                {isBn
                  ? 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে। ধন্যবাদ!'
                  : 'Your message has been delivered to our team. Thank you!'}
              </p>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-3.5 text-sm text-red-800 dark:text-red-200">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#334E3F] dark:text-[#A9C4B6]">
                {isBn ? 'আপনার নাম' : 'Your Name'}
              </span>
              <input
                type="text"
                maxLength={100}
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder={isBn ? 'যেমন: রাশেদ আহমেদ' : 'e.g. Rashed Ahmed'}
                className="w-full rounded-xl border border-[#CEDFD5] dark:border-[#244032] bg-[#FBFDFC] dark:bg-[#0B140F] px-3.5 py-2.5 text-sm text-[#102018] dark:text-[#EAF3ED] placeholder:text-[#7D9788] focus:outline-none focus:ring-2 focus:ring-[#065F46]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#334E3F] dark:text-[#A9C4B6]">
                {isBn ? 'ইমেইল বা মোবাইল' : 'Email or Phone'}
              </span>
              <input
                type="text"
                maxLength={120}
                required
                value={senderContact}
                onChange={(e) => setSenderContact(e.target.value)}
                placeholder={isBn ? '017XXXXXXXX বা email' : 'Phone or email address'}
                className="w-full rounded-xl border border-[#CEDFD5] dark:border-[#244032] bg-[#FBFDFC] dark:bg-[#0B140F] px-3.5 py-2.5 text-sm text-[#102018] dark:text-[#EAF3ED] placeholder:text-[#7D9788] focus:outline-none focus:ring-2 focus:ring-[#065F46]"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#334E3F] dark:text-[#A9C4B6]">
              {isBn ? 'বিষয়' : 'Subject'}
            </span>
            <input
              type="text"
              maxLength={160}
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={isBn ? 'বার্তার বিষয় লিখুন' : 'What is this about?'}
              className="w-full rounded-xl border border-[#CEDFD5] dark:border-[#244032] bg-[#FBFDFC] dark:bg-[#0B140F] px-3.5 py-2.5 text-sm text-[#102018] dark:text-[#EAF3ED] placeholder:text-[#7D9788] focus:outline-none focus:ring-2 focus:ring-[#065F46]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#334E3F] dark:text-[#A9C4B6]">
              {isBn ? 'বার্তা' : 'Message'}
            </span>
            <textarea
              rows={5}
              maxLength={1500}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                isBn ? 'আপনার প্রশ্ন বা মতামত এখানে লিখুন...' : 'Write your question or feedback here...'
              }
              className="w-full rounded-xl border border-[#CEDFD5] dark:border-[#244032] bg-[#FBFDFC] dark:bg-[#0B140F] px-3.5 py-2.5 text-sm text-[#102018] dark:text-[#EAF3ED] placeholder:text-[#7D9788] focus:outline-none focus:ring-2 focus:ring-[#065F46]"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#065F46] hover:bg-[#064E3B] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#042319] text-sm font-bold transition-colors disabled:opacity-60 cursor-pointer"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>{isBn ? 'বার্তা পাঠান' : 'Send Message'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
