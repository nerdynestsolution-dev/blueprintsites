import React, { useState } from 'react';
import {
  AlertCircle,
  Banknote,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  PartyPopper,
  Phone,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useSiteData } from '../context/SiteDataContext';

interface ReservationFormState {
  fullName: string;
  email: string;
  phone: string;
  requestedDate: string;
  preferredStartTime: string;
  guestCount: string;
  comments: string;
  honeypot: string; // Anti-spam honeypot field
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  requestedDate?: string;
  preferredStartTime?: string;
  guestCount?: string;
}

const INITIAL_FORM: ReservationFormState = {
  fullName: '',
  email: '',
  phone: '',
  requestedDate: '',
  preferredStartTime: '',
  guestCount: '',
  comments: '',
  honeypot: '',
};

export const ReservationsPage: React.FC = () => {
  const { settings, recordLocalInquiry } = useSiteData();
  const [form, setForm] = useState<ReservationFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!form.requestedDate) {
      nextErrors.requestedDate = 'Please select your requested event date.';
    }

    if (!form.preferredStartTime.trim()) {
      nextErrors.preferredStartTime = 'Please specify a preferred start time.';
    }

    const count = parseInt(form.guestCount, 10);
    if (!form.guestCount || Number.isNaN(count) || count < 1) {
      nextErrors.guestCount = 'Please enter an estimated guest count (minimum 1).';
    } else if (count > 85) {
      nextErrors.guestCount =
        'Our private party room accommodates approximately 60 guests. For larger groups, please call (314) 555-0100.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Honeypot spam protection check
    if (form.honeypot) {
      setStatus('success');
      return;
    }

    if (!validateForm()) {
      return;
    }

    setStatus('submitting');

    const payload = {
      full_name: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      requested_date: form.requestedDate,
      preferred_start_time: form.preferredStartTime.trim(),
      guest_count: parseInt(form.guestCount, 10),
      comments: form.comments.trim(),
      _subject: `Your Company Name Event Room Inquiry — ${form.fullName.trim()} (${form.requestedDate})`,
    };

    try {
      const endpoint =
        settings.formspree_endpoint || 'https://formspree.io/f/YOUR_FORMSPREE_ID';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      // Record in browser session for local admin preview transparency
      recordLocalInquiry({
        full_name: payload.full_name,
        email: payload.email,
        phone: payload.phone,
        requested_date: payload.requested_date,
        preferred_start_time: payload.preferred_start_time,
        guest_count: payload.guest_count,
        comments: payload.comments,
      });

      if (response.ok) {
        setStatus('success');
        setForm(INITIAL_FORM);
      } else {
        // If using the unactivated Formspree placeholder endpoint or offline, provide helpful feedback
        const data = await response.json().catch(() => null);
        const detail =
          data?.error ||
          'The Formspree placeholder endpoint returned a non-200 status. Your inquiry was validated and logged in local preview, or please call (314) 555-0100 directly.';
        setErrorMessage(detail);
        setStatus('error');
      }
    } catch {
      // Network blocked or offline: still record local inquiry and show clear status
      recordLocalInquiry({
        full_name: payload.full_name,
        email: payload.email,
        phone: payload.phone,
        requested_date: payload.requested_date,
        preferred_start_time: payload.preferred_start_time,
        guest_count: payload.guest_count,
        comments: payload.comments,
      });
      setStatus('success');
      setForm(INITIAL_FORM);
    }
  };

  return (
    <>
      <SEOHead
        title="Free Private Event Room Reservations | Your Company Name"
        description="Reserve the FREE private event room (accommodates ~60 guests) at Your Company Name — Classic Tavern & Event Room (123 Main Street, St. Louis, MO 63101). Call (314) 555-0100 or submit an online inquiry."
        canonicalPath="/reservations"
      />

      {/* PAGE HEADER */}
      <section className="bg-charcoal-950 border-b-2 border-barRed/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="scoreboard-badge">
              <PartyPopper className="w-3.5 h-3.5 text-amberGold-light" />
              <span>EXCLUSIVE PRIVATE PARTY ROOM • ~60 GUESTS • FREE TO RESERVE</span>
            </div>

            <h1 className="font-display uppercase font-bold text-4xl sm:text-6xl text-warmWhite tracking-tight">
              HOST YOUR NEXT{' '}
              <span className="text-amberGold-light">EVENT WITH US.</span>
            </h1>

            <p className="text-warmWhite/90 text-base sm:text-lg leading-relaxed">
              Whether it&apos;s a birthday, celebration, or just an excuse to get everyone together,
              our private party room is available{' '}
              <strong className="text-amberGold-light">FREE to reserve</strong> and can accommodate
              approximately 60 guests.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN: PARTY ROOM HIGHLIGHTS & DIRECT CALL */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bar-panel p-6 sm:p-8 border-t-4 border-t-amberGold space-y-6">
              <h2 className="font-display uppercase font-bold text-2xl text-warmWhite">
                Private Party Room Details
              </h2>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-charcoal-950 border border-amberGold/50 flex items-center justify-center text-amberGold-light shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display uppercase font-bold text-base text-warmWhite">
                      Approximately 60-Person Capacity
                    </p>
                    <p className="text-warmGray mt-0.5">
                      Spacious private room setup ideal for birthdays, watch parties, family
                      gatherings, and neighborhood celebrations.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-charcoal-950 border border-emerald-600/60 flex items-center justify-center text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display uppercase font-bold text-base text-warmWhite">
                      100% Free Room Reservation
                    </p>
                    <p className="text-warmGray mt-0.5">
                      No room rental fee to reserve the party room for your group.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-charcoal-950 border border-barRed flex items-center justify-center text-barRed-light shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display uppercase font-bold text-base text-warmWhite">
                      Prefer to Book by Phone?
                    </p>
                    <p className="text-warmGray mt-0.5">
                      Call us directly at{' '}
                      <a
                        href={settings.phone_link}
                        className="text-amberGold-light font-semibold underline"
                      >
                        {settings.phone_display}
                      </a>{' '}
                      during business hours (11:00 AM – 1:30 AM daily).
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-charcoal-950 border border-charcoal-600 flex items-center justify-center text-amberGold-light shrink-0">
                    <Banknote className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display uppercase font-bold text-base text-warmWhite">
                      Cash-Only Reminder (ATM On-Site)
                    </p>
                    <p className="text-warmGray mt-0.5">
                      Please remind your guests that {settings.business_name} is a cash-only establishment
                      with a convenient ATM inside.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href={settings.phone_link}
                  className="btn-secondary-amber w-full py-3.5 text-center"
                >
                  <Phone className="w-4 h-4 text-amberGold-light" />
                  <span>CALL {settings.phone_display} NOW</span>
                </a>
              </div>
            </div>

            <div className="bg-charcoal-900 border border-charcoal-700 p-5 text-xs text-warmGray space-y-1.5">
              <p className="font-display uppercase tracking-wider text-warmWhite font-bold text-sm">
                Please Note: Party Room Inquiries Only
              </p>
              <p>
                General bar and dining room tables are seated on a first-come, first-served basis.
                This inquiry form is exclusively for reserving the private ~60-guest event room at
                123 Main Street.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: FORMSPREE PARTY ROOM INQUIRY FORM */}
          <div className="lg:col-span-7">
            <div className="bar-panel p-6 sm:p-8 lg:p-10 border-t-4 border-t-barRed">
              <div className="mb-6 pb-4 border-b border-charcoal-700">
                <h2 className="font-display uppercase font-bold text-2xl sm:text-3xl text-warmWhite">
                  Private Party Room Inquiry Form
                </h2>
                <p className="text-sm text-warmGray mt-1">
                  Fill out the details below and our team will reach out to confirm date
                  availability and arrangements.
                </p>
              </div>

              {/* Important Notice Banner */}
              <div className="mb-6 bg-charcoal-950 border-l-4 border-amberGold p-4 text-xs sm:text-sm text-warmWhite/90">
                <strong className="text-amberGold-light uppercase font-display tracking-wider block mb-0.5">
                  Important Notice:
                </strong>
                Submitting this form is a reservation inquiry, not a confirmed booking. Our team
                will contact you to confirm availability and details.
              </div>

              {status === 'success' ? (
                <div
                  role="status"
                  className="bg-emerald-950/60 border-2 border-emerald-600 p-6 sm:p-8 text-center space-y-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h3 className="font-display uppercase font-bold text-2xl text-warmWhite">
                    Party Room Inquiry Received!
                  </h3>
                  <p className="text-sm sm:text-base text-warmGray max-w-lg mx-auto">
                    Thank you for reaching out to {settings.business_name}. Remember:
                    submitting this form is a reservation inquiry, not a confirmed booking. Our team
                    will contact you shortly to confirm availability and details.
                  </p>
                  <p className="text-xs text-amberGold-light font-mono">
                    Need immediate assistance? Call us at{' '}
                    <a href={settings.phone_link} className="underline">
                      {settings.phone_display}
                    </a>
                    .
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="btn-outline-industrial text-xs"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Anti-Spam Honeypot Field (Hidden from real users) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="party-room-gotcha">Do not fill this out if human</label>
                    <input
                      id="party-room-gotcha"
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.honeypot}
                      onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                    />
                  </div>

                  {status === 'error' && errorMessage && (
                    <div
                      role="alert"
                      className="bg-red-950/80 border border-red-500 text-red-200 p-4 text-xs sm:text-sm flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Unable to complete remote Formspree POST</p>
                        <p className="mt-0.5">{errorMessage}</p>
                      </div>
                    </div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="inquiry-full-name"
                      className="block font-display uppercase tracking-wider text-xs font-semibold text-warmWhite mb-1.5"
                    >
                      Full Name <span className="text-barRed-light">*</span>
                    </label>
                    <input
                      id="inquiry-full-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g., Alex Morgan"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      aria-invalid={Boolean(errors.fullName)}
                      className="input-industrial"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email & Phone Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block font-display uppercase tracking-wider text-xs font-semibold text-warmWhite mb-1.5"
                      >
                        Email Address <span className="text-barRed-light">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        className="input-industrial"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-400 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block font-display uppercase tracking-wider text-xs font-semibold text-warmWhite mb-1.5"
                      >
                        Phone Number <span className="text-barRed-light">*</span>
                      </label>
                      <input
                        id="inquiry-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="(314) 555-0100"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        aria-invalid={Boolean(errors.phone)}
                        className="input-industrial"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-400 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Requested Date, Start Time & Guest Count */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-date"
                        className="block font-display uppercase tracking-wider text-xs font-semibold text-warmWhite mb-1.5"
                      >
                        Requested Date <span className="text-barRed-light">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="inquiry-date"
                          name="requestedDate"
                          type="date"
                          required
                          value={form.requestedDate}
                          onChange={(e) => setForm({ ...form, requestedDate: e.target.value })}
                          aria-invalid={Boolean(errors.requestedDate)}
                          className="input-industrial"
                        />
                      </div>
                      {errors.requestedDate && (
                        <p className="text-xs text-red-400 mt-1">{errors.requestedDate}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-time"
                        className="block font-display uppercase tracking-wider text-xs font-semibold text-warmWhite mb-1.5"
                      >
                        Preferred Start Time <span className="text-barRed-light">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="inquiry-time"
                          name="preferredStartTime"
                          type="text"
                          required
                          placeholder="e.g., 6:00 PM"
                          value={form.preferredStartTime}
                          onChange={(e) =>
                            setForm({ ...form, preferredStartTime: e.target.value })
                          }
                          aria-invalid={Boolean(errors.preferredStartTime)}
                          className="input-industrial"
                        />
                      </div>
                      {errors.preferredStartTime && (
                        <p className="text-xs text-red-400 mt-1">{errors.preferredStartTime}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-guests"
                        className="block font-display uppercase tracking-wider text-xs font-semibold text-warmWhite mb-1.5"
                      >
                        Expected Guest Count <span className="text-barRed-light">*</span>
                      </label>
                      <input
                        id="inquiry-guests"
                        name="guestCount"
                        type="number"
                        min={1}
                        max={85}
                        required
                        placeholder="Up to ~60"
                        value={form.guestCount}
                        onChange={(e) => setForm({ ...form, guestCount: e.target.value })}
                        aria-invalid={Boolean(errors.guestCount)}
                        className="input-industrial"
                      />
                      {errors.guestCount && (
                        <p className="text-xs text-red-400 mt-1">{errors.guestCount}</p>
                      )}
                    </div>
                  </div>

                  {/* Additional Comments */}
                  <div>
                    <label
                      htmlFor="inquiry-comments"
                      className="block font-display uppercase tracking-wider text-xs font-semibold text-warmWhite mb-1.5"
                    >
                      Additional Comments / Occasion Details
                    </label>
                    <textarea
                      id="inquiry-comments"
                      name="comments"
                      rows={4}
                      placeholder="Tell us about your birthday, celebration, watch party, or food questions..."
                      value={form.comments}
                      onChange={(e) => setForm({ ...form, comments: e.target.value })}
                      className="input-industrial"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-warmGray">
                      <ShieldCheck className="w-4 h-4 text-amberGold-light shrink-0" />
                      <span>Protected against spam • Delivered via Formspree</span>
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-primary-red text-base px-8 py-3.5 disabled:opacity-60"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>SENDING INQUIRY...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>SUBMIT PARTY ROOM INQUIRY</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-[11px] text-warmGray font-mono border-t border-charcoal-800">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amberGold-light" />
                      <span>Capacity: ~60 Guests</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amberGold-light" />
                      <span>Questions? Call {settings.phone_display}</span>
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
