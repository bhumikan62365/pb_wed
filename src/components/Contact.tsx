import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { ContactFormData } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

interface ContactProps {
  onNotify: (message: string) => void;
  onLinkedInPlaceholderClick: () => void;
}

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

const INITIAL_FORM: ContactFormData = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact({ onNotify, onLinkedInPlaceholderClick }: ContactProps) {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'mailto-ready'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasLinkedIn = Boolean(PROFILE.linkedinUrl && PROFILE.linkedinUrl.trim().length > 0);

  const validate = (data: ContactFormData): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      next.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'error' || status === 'success' || status === 'mailto-ready') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `From: ${form.fullName.trim()} (${form.email.trim()})\n\n${form.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setStatusMessage('Please review the highlighted fields before sending.');
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

    if (!serviceId || !templateId || !publicKey) {
      setStatus('mailto-ready');
      setStatusMessage(
        'EmailJS keys are not configured in this environment yet. Use the direct email draft button below or configure VITE_EMAILJS_* variables.'
      );
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.fullName.trim(),
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          to_name: PROFILE.fullName,
        },
        { publicKey }
      );
      setStatus('success');
      setStatusMessage('Your message has been sent successfully. Thank you for reaching out!');
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus('error');
      setStatusMessage(
        'Unable to send message through EmailJS right now. You can retry or email bhumikan62365@gmail.com directly.'
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      onNotify('Email address copied to clipboard.');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onNotify(`Email: ${PROFILE.email}`);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08. Contact"
          title="Get In Touch"
          subtitle="Open to software development internships, AI & computer vision collaborations, and campus placement opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/[0.08] bg-[#0D0F14] p-6 sm:p-8 lg:col-span-5 space-y-6"
          >
            <div>
              <h3 className="text-lg font-semibold text-zinc-50">
                Contact Information
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                Reach out directly via email, phone, or GitHub, or send a message using the form.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/[0.07] pt-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <div>
                  <p className="text-xs text-zinc-400">Name & Location</p>
                  <p className="mt-0.5 font-medium text-zinc-100">
                    {PROFILE.fullName} · {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-400">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block truncate font-medium text-zinc-100 hover:text-indigo-300 transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#12151E] text-zinc-300 hover:border-indigo-400/50 hover:text-white transition-colors"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <div>
                  <p className="text-xs text-zinc-400">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="mt-0.5 block font-mono text-sm font-medium text-zinc-100 tabular-nums hover:text-indigo-300 transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-white/[0.07] pt-5 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#12151E] px-4 py-2 text-xs font-medium text-zinc-100 hover:border-white/25 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <Github className="h-4 w-4 shrink-0" />
                <span>GitHub</span>
              </a>

              {hasLinkedIn ? (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#12151E] px-4 py-2 text-xs font-medium text-zinc-100 hover:border-white/25 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Linkedin className="h-4 w-4 shrink-0" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onLinkedInPlaceholderClick}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-transparent px-4 py-2 text-xs font-medium text-zinc-300 hover:border-indigo-400/50 hover:text-zinc-50 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Linkedin className="h-4 w-4 shrink-0" />
                  <span>LinkedIn (Add URL)</span>
                </button>
              )}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/[0.08] bg-[#0D0F14] p-6 sm:p-8 lg:col-span-7 space-y-5"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="block text-xs font-medium text-zinc-300 mb-2"
                >
                  Full Name
                </label>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full rounded-lg border border-white/[0.1] bg-[#090A0E] px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none transition-colors"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-zinc-300 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-lg border border-white/[0.1] bg-[#090A0E] px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none transition-colors"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-zinc-300 mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                placeholder="Internship opportunity / Project collaboration"
                aria-invalid={Boolean(errors.subject)}
                className="w-full rounded-lg border border-white/[0.1] bg-[#090A0E] px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none transition-colors"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-rose-400" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-zinc-300 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Write your message here..."
                aria-invalid={Boolean(errors.message)}
                className="w-full resize-y rounded-lg border border-white/[0.1] bg-[#090A0E] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none transition-colors"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-400" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            {status === 'success' && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{statusMessage}</span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{statusMessage}</span>
              </div>
            )}

            {status === 'mailto-ready' && (
              <div
                role="status"
                className="flex flex-col gap-3 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-4 py-3.5 text-sm text-indigo-100 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" />
                  <span>{statusMessage}</span>
                </div>
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500 whitespace-nowrap shrink-0"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open Email Draft</span>
                </a>
              </div>
            )}

            <div className="pt-1 flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Send className="h-4 w-4 shrink-0" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
