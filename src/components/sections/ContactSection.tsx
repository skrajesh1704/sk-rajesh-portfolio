import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { profileData } from '../../data/profile';
import { SectionHeading } from '../common/SectionHeading';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please enter a subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');
    setFeedbackMessage('');

    if (!isEmailJsConfigured) {
      if (profileData.social.email) {
        const mailto = `mailto:${encodeURIComponent(profileData.social.email)}?subject=${encodeURIComponent(
          form.subject.trim()
        )}&body=${encodeURIComponent(
          `From: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`
        )}`;
        window.location.href = mailto;
        setStatus('success');
        setFeedbackMessage('Opening your email client with your message details.');
        return;
      }

      setStatus('error');
      setFeedbackMessage(
        'Contact form delivery is not configured yet. Please reach out directly via LinkedIn or configure EmailJS environment variables.'
      );
      return;
    }

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID!,
        EMAILJS_TEMPLATE_ID!,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY!,
        }
      );

      setStatus('success');
      setFeedbackMessage('Thank you! Your message has been sent successfully.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Something went wrong while sending your message. Please try again or reach out via LinkedIn.'
      );
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Together!"
          description="Have a project in mind or want to discuss opportunities? Feel free to reach out!"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Social & Direct Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="surface-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-[var(--text)]">
                Connect with Me
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                Open to software engineering roles, Flutter projects, and full-stack collaboration.
              </p>

              <div className="mt-6 space-y-3.5">
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 transition-colors hover:border-violet-500/40"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase text-[var(--muted)]">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-semibold text-[var(--text)]">
                      Sk Rajesh
                    </p>
                  </div>
                </a>

                {profileData.social.github ? (
                  <a
                    href={profileData.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 transition-colors hover:border-violet-500/40"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-[var(--primary)]">
                      <Github className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase text-[var(--muted)]">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-semibold text-[var(--text)]">
                        View Repositories
                      </p>
                    </div>
                  </a>
                ) : null}

                {profileData.social.email ? (
                  <a
                    href={`mailto:${profileData.social.email}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 transition-colors hover:border-violet-500/40"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase text-[var(--muted)]">
                        Email
                      </p>
                      <p className="truncate text-sm font-semibold text-[var(--text)]">
                        {profileData.social.email}
                      </p>
                    </div>
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-violet-500 focus:outline-none"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-violet-500 focus:outline-none"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project inquiry or opportunity"
                  className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-violet-500 focus:outline-none"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.subject}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or role..."
                  className="mt-2 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-violet-500 focus:outline-none"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>
                ) : null}
              </div>

              {status === 'success' || status === 'error' ? (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    status === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{feedbackMessage}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="gradient-bg inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-violet-500/40 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
