import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { budgetOptions, goalOptions, revenueOptions } from '../data/content';
import { isLeadDeliveryConfigured, site, type LeadContext } from '../config';
import { getAttribution } from '../lib/attribution';
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  MailIcon,
  Sparkle,
  SpinnerIcon,
  StarMark,
} from './ui/Icons';

type FormValues = {
  goal: string;
  revenue: string;
  budget: string;
  name: string;
  email: string;
  company: string;
  website: string;
  message: string;
};

type FormErrors = Partial<Record<'goal' | 'name' | 'email' | 'company', string>>;
type Status = 'idle' | 'submitting' | 'success';

type LeadPayload = FormValues & {
  source: string;
  tier: string;
  submittedAt: string;
  pageUrl: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  referrer: string;
  landingPage: string;
};

export type LeadFormProps = {
  context: LeadContext | null;
  /** Supplied by the modal; omit for inline use on the contact page. */
  onClose?: () => void;
  variant?: 'modal' | 'inline';
  /** Keeps element ids unique if a modal opens while the inline form is mounted. */
  idPrefix?: string;
};

const LEADS_KEY = 'kinetiq_leads_v1';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

function initialForm(context: LeadContext | null): FormValues {
  const tierGoal =
    context?.tier === 'Growth Engine'
      ? 'Scale DTC revenue'
      : context?.tier === 'Launch Sprint'
        ? 'Launch a new brand'
        : '';
  return {
    goal: context?.goal ?? tierGoal,
    revenue: '',
    budget: '',
    name: '',
    email: '',
    company: '',
    website: '',
    message: '',
  };
}

function persistLead(payload: LeadPayload) {
  try {
    const raw = window.localStorage.getItem(LEADS_KEY);
    const list = raw ? (JSON.parse(raw) as unknown[]) : [];
    const next = Array.isArray(list) ? [...list, payload].slice(-25) : [payload];
    window.localStorage.setItem(LEADS_KEY, JSON.stringify(next));
  } catch {
    /* Storage can be blocked (private mode); the email fallback still works. */
  }
}

function briefToText(payload: LeadPayload) {
  const lines = [
    'New growth call enquiry — KINETIQ',
    '',
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company: ${payload.company}`,
  ];
  if (payload.website) lines.push(`Website: ${payload.website}`);
  lines.push(`Primary goal: ${payload.goal}`);
  if (payload.revenue) lines.push(`Current revenue: ${payload.revenue}`);
  if (payload.budget) lines.push(`Budget range: ${payload.budget}`);
  if (payload.tier) lines.push(`Interested in: ${payload.tier}`);
  if (payload.message) lines.push('', 'About the business:', payload.message);
  lines.push('', `Source: ${payload.source}`, `Submitted: ${payload.submittedAt}`);
  return lines.join('\n');
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

/** Sends the lead to whichever backend is configured. Returns true when the server confirmed receipt. */
async function deliverLead(payload: LeadPayload): Promise<boolean> {
  if (site.web3formsKey) {
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `New growth call enquiry — ${payload.company || payload.name}`,
          from_name: 'KINETIQ website',
          replyto: payload.email,
          ...payload,
        }),
      });
      if (!res.ok) return false;
      const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
      return Boolean(data?.success ?? true);
    } catch {
      return false;
    }
  }

  if (site.leadEndpoint) {
    try {
      const res = await fetch(site.leadEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  // Demo mode: no backend configured — small pause so the interaction feels real.
  await new Promise((resolve) => window.setTimeout(resolve, 550));
  return false;
}

export function LeadForm({ context, onClose, variant = 'modal', idPrefix = 'lead' }: LeadFormProps) {
  const inline = variant === 'inline';
  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState<FormValues>(() => initialForm(context));
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [lead, setLead] = useState<LeadPayload | null>(null);
  const [deliveryFailed, setDeliveryFailed] = useState(false);
  const [delivered, setDelivered] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const companyRef = useRef<HTMLInputElement>(null);

  const ids = {
    title: `${idPrefix}-title`,
    name: `${idPrefix}-name`,
    email: `${idPrefix}-email`,
    company: `${idPrefix}-company`,
    website: `${idPrefix}-website`,
    message: `${idPrefix}-message`,
    hp: `${idPrefix}-hp`,
    nameError: `${idPrefix}-name-error`,
    emailError: `${idPrefix}-email-error`,
    companyError: `${idPrefix}-company-error`,
    goalError: `${idPrefix}-goal-error`,
  };

  useEffect(() => {
    if (step !== 2 || status === 'success') return;
    // Inline contact page: don't yank the page when it first loads, only when the user advances.
    const timer = window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 80);
    return () => window.clearTimeout(timer);
  }, [step, status]);

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof FormErrors];
        return next;
      });
    }
  };

  const validateStepOne = () => {
    const next: FormErrors = {};
    if (!form.goal) next.goal = 'Pick the goal that fits best — you can change it later.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const validateStepTwo = () => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please add your name.';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Enter a valid work email so we can reply.';
    if (!form.company.trim()) next.company = 'Add your company or brand.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goToStepTwo = () => {
    if (!validateStepOne()) return;
    setStep(2);
    if (inline) {
      window.requestAnimationFrame(() => {
        document.getElementById(`${idPrefix}-form`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const goToStepOne = () => {
    setErrors({});
    setStep(1);
  };

  const buildPayload = (): LeadPayload => {
    const attr = getAttribution();
    return {
      ...form,
      goal: form.goal.trim(),
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      website: form.website.trim(),
      message: form.message.trim(),
      source: context?.source ?? 'website',
      tier: context?.tier ?? '',
      submittedAt: new Date().toISOString(),
      pageUrl: typeof window !== 'undefined' ? window.location.href : '',
      utmSource: attr.utmSource,
      utmMedium: attr.utmMedium,
      utmCampaign: attr.utmCampaign,
      referrer: attr.referrer,
      landingPage: attr.landingPage,
    };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;
    if (!validateStepTwo()) {
      if (!form.name.trim()) nameRef.current?.focus();
      else if (!EMAIL_RE.test(form.email.trim())) emailRef.current?.focus();
      else companyRef.current?.focus();
      return;
    }

    const payload = buildPayload();
    setStatus('submitting');
    setSubmitError('');
    setDeliveryFailed(false);

    // Honeypot: bots that fill the hidden field get a silent no-op success.
    let ok = false;
    if (honeypot.trim()) {
      ok = false;
    } else {
      ok = await deliverLead(payload);
    }

    if (honeypot.trim()) {
      setLead(payload);
      setDelivered(true);
      setDeliveryFailed(false);
      setStatus('success');
      return;
    }

    persistLead(payload);
    setLead(payload);
    setDelivered(isLeadDeliveryConfigured && ok);
    setDeliveryFailed(isLeadDeliveryConfigured && !ok);
    setStatus('success');
  };

  const editBrief = () => {
    setStatus('idle');
    setErrors({});
    setSubmitError('');
    setStep(1);
  };

  const resetForm = () => {
    setStep(1);
    setForm(initialForm(context));
    setErrors({});
    setStatus('idle');
    setLead(null);
    setDelivered(false);
    setDeliveryFailed(false);
    setSubmitError('');
    setCopied(false);
    setHoneypot('');
  };

  const mailtoHref = useMemo(() => {
    const payload = lead ?? buildPayload();
    const subject = `Growth call enquiry — ${payload.company || payload.name || 'New brand'}`;
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefToText(payload))}`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lead]);

  const handleCopy = async () => {
    if (!lead) return;
    const ok = await copyToClipboard(briefToText(lead));
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } else {
      setSubmitError('Copying isn’t available in this browser — use “Send my brief by email” instead.');
    }
  };

  const stepLabel = step === 1 ? 'THE BRIEF' : 'YOUR DETAILS';

  return (
    <div className={`lead-flow ${inline ? 'lead-flow--inline' : ''}`}>
      {status === 'success' && lead ? (
        <div className="lead-success" role="status" aria-live="polite">
          <span className="lead-success-icon" aria-hidden="true">
            <CheckIcon />
          </span>

          <span className="eyebrow light">
            <span className="eyebrow-line" />
            {delivered ? 'BRIEF RECEIVED' : 'ALMOST THERE'}
          </span>

          <h2 id={ids.title} className="lead-title">
            {delivered ? (
              <>
                You’re on <em>the radar.</em>
              </>
            ) : (
              <>
                Your brief is <em>ready.</em>
              </>
            )}
          </h2>

          <p className="lead-success-text">
            {delivered
              ? `Thanks, ${lead.name.split(' ')[0]}. Your brief just landed with our strategy team. A senior strategist will reply within one business day.`
              : deliveryFailed
                ? 'Our form server hiccuped just now, so your brief is saved below. Send it straight to our inbox and we’ll reply within one business day.'
                : `Thanks, ${lead.name.split(' ')[0]}. Your brief is saved on this device — one tap sends it straight to our inbox. We reply to every serious enquiry within one business day.`}
          </p>

          <div className="lead-summary">
            <div className="lead-summary-head">
              <span>YOUR BRIEF</span>
              <button type="button" onClick={editBrief} className="lead-edit" aria-label="Edit your brief">
                Edit
              </button>
            </div>
            <dl>
              {context?.tier && (
                <div>
                  <dt>Interested in</dt>
                  <dd>{context.tier}</dd>
                </div>
              )}
              <div>
                <dt>Primary goal</dt>
                <dd>{lead.goal}</dd>
              </div>
              <div>
                <dt>Company</dt>
                <dd>{lead.company}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{lead.email}</dd>
              </div>
              {lead.budget && (
                <div>
                  <dt>Budget</dt>
                  <dd>{lead.budget}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="lead-success-actions">
            {site.bookingUrl ? (
              <a className="btn btn-primary btn-lg" href={site.bookingUrl} target="_blank" rel="noreferrer noopener">
                Pick a time on our calendar
                <ArrowUpRight />
              </a>
            ) : delivered && !inline ? (
              <button type="button" className="btn btn-primary btn-lg" onClick={onClose}>
                Great — close this
                <CheckIcon />
              </button>
            ) : delivered && inline ? (
              <button type="button" className="btn btn-primary btn-lg" onClick={resetForm}>
                Submit another enquiry
                <ArrowRight />
              </button>
            ) : (
              <a className="btn btn-primary btn-lg" href={mailtoHref}>
                Send my brief by email
                <MailIcon />
              </a>
            )}

            <button type="button" className="btn btn-ghost-light btn-lg" onClick={handleCopy}>
              {copied ? (
                <>
                  Copied to clipboard
                  <CheckIcon />
                </>
              ) : (
                <>
                  Copy brief
                  <CopyIcon />
                </>
              )}
            </button>
          </div>

          {!delivered && site.bookingUrl && (
            <a className="lead-text-link" href={mailtoHref}>
              Or send it by email instead <ArrowUpRight />
            </a>
          )}
          {submitError && <p className="lead-error lead-success-error">{submitError}</p>}

          <div className="lead-success-foot">
            <span>
              <Sparkle /> Prefer to talk it through? Email{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </span>
            {delivered && site.bookingUrl && (
              <button type="button" className="lead-reset" onClick={resetForm}>
                Submit another enquiry
              </button>
            )}
          </div>
        </div>
      ) : (
        <form
          id={`${idPrefix}-form`}
          className="lead-form"
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby={ids.title}
          aria-busy={status === 'submitting'}
        >
          <div className="lead-progress" aria-hidden="true">
            <span className="is-filled" />
            <span className={step === 2 ? 'is-filled' : ''} />
          </div>

          <div className="lead-kicker">
            <span>
              STEP {step} OF 2 — {stepLabel}
            </span>
            {context?.tier && <span className="lead-tier-pill">Interested in {context.tier}</span>}
          </div>

          {/* Honeypot — hidden from real visitors, tempting to bots */}
          <div className="lead-hp" aria-hidden="true">
            <label htmlFor={ids.hp}>Leave this field empty</label>
            <input
              id={ids.hp}
              name="hp_field"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {step === 1 ? (
            <>
              <h2 id={ids.title} className="lead-title">
                What are we <em>building?</em>
              </h2>
              <p className="lead-sub">
                Two quick questions so we can tailor your free teardown. No essays required — takes under 60 seconds.
              </p>

              <fieldset className="lead-fieldset">
                <legend className="lead-legend">
                  Your #1 goal <span>Required</span>
                </legend>
                <div className={`choice-grid ${errors.goal ? 'has-error' : ''}`}>
                  {goalOptions.map((opt) => (
                    <label key={opt} className={`choice-card ${form.goal === opt ? 'is-selected' : ''}`}>
                      <input
                        className="choice-input"
                        type="radio"
                        name="goal"
                        value={opt}
                        checked={form.goal === opt}
                        onChange={() => update('goal', opt)}
                      />
                      <span className="choice-check" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
                {errors.goal && (
                  <p className="lead-error" id={ids.goalError} role="alert">
                    {errors.goal}
                  </p>
                )}
              </fieldset>

              <fieldset className="lead-fieldset">
                <legend className="lead-legend">
                  Current monthly revenue <span>Optional</span>
                </legend>
                <div className="choice-pills">
                  {revenueOptions.map((opt) => (
                    <label key={opt} className={`choice-pill ${form.revenue === opt ? 'is-selected' : ''}`}>
                      <input
                        className="choice-input"
                        type="radio"
                        name="revenue"
                        value={opt}
                        checked={form.revenue === opt}
                        onChange={() => update('revenue', opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="lead-fieldset">
                <legend className="lead-legend">
                  Monthly budget for growth <span>Optional</span>
                </legend>
                <div className="choice-pills">
                  {budgetOptions.map((opt) => (
                    <label key={opt} className={`choice-pill ${form.budget === opt ? 'is-selected' : ''}`}>
                      <input
                        className="choice-input"
                        type="radio"
                        name="budget"
                        value={opt}
                        checked={form.budget === opt}
                        onChange={() => update('budget', opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="lead-actions">
                <span className="lead-actions-note">No spam. No obligation. Just a smarter plan.</span>
                <button type="button" className="btn btn-primary btn-lg" onClick={goToStepTwo}>
                  Continue
                  <ArrowRight />
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 id={ids.title} className="lead-title">
                Where should we send <em>the plan?</em>
              </h2>
              <p className="lead-sub">
                A few details so we can come to your call prepared. We’ll reply within one business day.
              </p>

              <div className="lead-fields">
                <div className={`field ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor={ids.name}>
                    Full name <span>Required</span>
                  </label>
                  <input
                    ref={nameRef}
                    id={ids.name}
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? ids.nameError : undefined}
                    required
                  />
                  {errors.name && (
                    <p className="lead-error" id={ids.nameError} role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className={`field ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor={ids.email}>
                    Work email <span>Required</span>
                  </label>
                  <input
                    ref={emailRef}
                    id={ids.email}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="alex@yourbrand.com"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? ids.emailError : undefined}
                    required
                  />
                  {errors.email && (
                    <p className="lead-error" id={ids.emailError} role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className={`field ${errors.company ? 'has-error' : ''}`}>
                  <label htmlFor={ids.company}>
                    Company / brand <span>Required</span>
                  </label>
                  <input
                    ref={companyRef}
                    id={ids.company}
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your brand or company"
                    value={form.company}
                    onChange={(e) => update('company', e.target.value)}
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? ids.companyError : undefined}
                    required
                  />
                  {errors.company && (
                    <p className="lead-error" id={ids.companyError} role="alert">
                      {errors.company}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor={ids.website}>
                    Website or socials <span>Optional</span>
                  </label>
                  <input
                    id={ids.website}
                    name="website"
                    type="text"
                    inputMode="url"
                    autoComplete="url"
                    placeholder="yourbrand.com or @yourbrand"
                    value={form.website}
                    onChange={(e) => update('website', e.target.value)}
                  />
                </div>

                <div className="field field--full">
                  <label htmlFor={ids.message}>
                    Anything we should know? <span>Optional</span>
                  </label>
                  <textarea
                    id={ids.message}
                    name="message"
                    rows={3}
                    placeholder="Where you’re stuck, what you’ve tried, what winning looks like in 12 months…"
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                  />
                </div>
              </div>

              <div className="lead-goal-preview">
                <span>YOUR GOAL</span>
                <strong>{form.goal || 'Not selected yet'}</strong>
                <button type="button" onClick={goToStepOne} className="lead-edit">
                  Edit
                </button>
              </div>

              {submitError && (
                <p className="lead-error" role="alert">
                  {submitError}
                </p>
              )}

              <div className="lead-actions">
                <button type="button" className="btn btn-ghost-light" onClick={goToStepOne} disabled={status === 'submitting'}>
                  Back
                </button>
                <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'submitting'}>
                  {status === 'submitting' ? (
                    <>
                      Sending your brief
                      <SpinnerIcon className="spin" />
                    </>
                  ) : (
                    <>
                      Send my brief
                      <ArrowUpRight />
                    </>
                  )}
                </button>
              </div>

              <p className="lead-privacy">
                By submitting, you agree to be contacted about your enquiry. No lists, no spam — unsubscribe anytime.
                Read our <Link to="/privacy">privacy policy</Link>.
              </p>
            </>
          )}
        </form>
      )}
    </div>
  );
}

/** Small brand strip used at the top of the modal variant. */
export function LeadBrandStrip() {
  return (
    <div className="lead-brand">
      <StarMark />
      <span>{site.name}®</span>
      <span className="lead-brand-sep">/</span>
      <span>GROWTH CALL</span>
    </div>
  );
}
