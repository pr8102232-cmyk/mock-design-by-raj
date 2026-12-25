import { Fragment, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ASSET_BASE, BRAND_NAME, INQUIRY_EMAIL, INQUIRY_ENDPOINT } from '../config/siteConfig';

const STEP_TITLES = [
  'About you',
  'Your project',
  'Your vision',
  'Investment and timeline',
  'Tell us more',
  'Review your inquiry',
];

const SERVICE_OPTIONS = [
  'Full-service interior design',
  'Virtual interior design',
  'Renovation / remodeling',
  'New construction',
  'Furniture, lighting and décor selection',
  'Exterior / outdoor design',
  'Design consultation',
  'Home staging',
];

const STYLE_OPTIONS = [
  'Modern',
  'Contemporary',
  'Transitional',
  'Traditional',
  'Organic modern',
  'Minimalist',
  'Open to guidance',
];

const INITIAL_DATA = {
  'Full name': '',
  'Email address': '',
  'Phone number': '',
  'Project location': '',
  'Project type': '',
  Services: [],
  'Project stage': '',
  Spaces: '',
  Style: [],
  'Desired feeling': '',
  'Inspiration link': '',
  Budget: '',
  Timeline: '',
  'Completion milestone': '',
  'Reason for reaching out': '',
  'Referral source': '',
  'Next step': '',
  'Contact consent': false,
};

export default function InquiryPage() {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(() => {
    if (searchParams.get('service') === 'virtual') {
      return { ...INITIAL_DATA, Services: ['Virtual interior design'] };
    }
    return INITIAL_DATA;
  });
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const formRef = useRef(null);
  const cardRef = useRef(null);
  const headingRef = useRef(null);
  const didMount = useRef(false);

  useEffect(() => {
    if (searchParams.get('service') === 'virtual') {
      setFormData((prev) =>
        prev.Services.includes('Virtual interior design')
          ? prev
          : { ...prev, Services: [...prev.Services, 'Virtual interior design'] }
      );
    }
  }, [searchParams]);

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    cardRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [step]);

  function handleChange(name, value) {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleCheckboxGroup(name, value) {
    setFormData((prev) => {
      const current = prev[name];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [name]: next };
    });
  }

  function validateCurrentStep() {
    const section = formRef.current?.querySelector(`[data-step="${step}"]`);
    if (!section) return true;
    const fields = section.querySelectorAll('input, select, textarea');
    for (const el of fields) {
      if (!el.checkValidity()) {
        el.reportValidity();
        return false;
      }
    }
    return true;
  }

  function handleNext() {
    if (validateCurrentStep()) {
      setStatus('');
      setStep((s) => Math.min(s + 1, STEP_TITLES.length - 1));
    }
  }

  function handleBack() {
    if (!submitting) {
      setStatus('');
      setStep((s) => Math.max(s - 1, 0));
    }
  }

  function buildPayload() {
    const payload = {};
    for (const [key, val] of Object.entries(formData)) {
      if (Array.isArray(val)) {
        if (val.length > 0) payload[key] = val;
      } else if (typeof val === 'boolean') {
        if (val) payload[key] = 'Yes';
      } else if (String(val).trim()) {
        payload[key] = val.trim();
      }
    }
    return payload;
  }

  function validateAllSteps() {
    for (let index = 0; index < STEP_TITLES.length - 1; index += 1) {
      const section = formRef.current?.querySelector(`[data-step="${index}"]`);
      if (!section) continue;
      const fields = section.querySelectorAll('input, select, textarea');
      for (const el of fields) {
        if (!el.checkValidity()) {
          setStep(index);
          window.setTimeout(() => el.reportValidity(), 0);
          return false;
        }
      }
    }
    return true;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const isReview = step === STEP_TITLES.length - 1;
    if (!isReview) {
      handleNext();
      return;
    }
    if (submitting) return;
    if (honeypot) return;
    if (!validateAllSteps()) return;

    const payload = buildPayload();
    const emailPayload = {};
    for (const [key, value] of Object.entries(payload)) {
      emailPayload[key] = Array.isArray(value) ? value.join(', ') : value;
    }
    emailPayload._subject = `New ${BRAND_NAME} project inquiry from ${payload['Full name'] || 'website visitor'}`;
    emailPayload._replyto = payload['Email address'] || '';
    emailPayload._template = 'table';
    emailPayload._captcha = 'false';

    setSubmitting(true);
    setStatus('Sending your inquiry…');
    try {
      const response = await fetch(INQUIRY_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(emailPayload),
      });
      const result = await response.json().catch(() => ({}));
      const accepted = result.success === true || result.success === 'true';
      if (!response.ok || !accepted) {
        throw new Error(result.message || 'Submission failed');
      }
      setSubmitted(true);
      setStatus(
        `Details received and sent to ${INQUIRY_EMAIL}. ${BRAND_NAME} will be in touch.`
      );
      cardRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    } catch (error) {
      const message = String(error?.message || '');
      if (/activat|confirm/i.test(message)) {
        setStatus(
          `FormSubmit sent an activation email to ${INQUIRY_EMAIL}. Open that inbox, click Activate Form, then submit this questionnaire again.`
        );
      } else {
        setStatus('Your inquiry could not be sent. Please try again.');
      }
      cardRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    } finally {
      setSubmitting(false);
    }
  }

  const isReview = step === STEP_TITLES.length - 1;
  const reviewEntries = Object.entries(buildPayload());

  return (
    <div className="inquiry-page">
      <div className="inquiry-heading">
        <h1>Begin your design journey.</h1>
        <p>Tell us a little about your project, your vision and the spaces you would like to transform.</p>
      </div>

      <div className="inquiry-layout">
        <div className="form-card" ref={cardRef}>
          <form ref={formRef} onSubmit={handleSubmit} noValidate>
            <label className="hp-field" aria-hidden="true">
              Company
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </label>
            <div className="step-meta">
              <span>{isReview ? 'Review' : `Step ${step + 1} of 5`}</span>
              <span>{STEP_TITLES[step]}</span>
            </div>
            <progress value={Math.min(step + 1, 5)} max="5" aria-label="Questionnaire progress" />
            <p className="required-note">* Required fields</p>

            {step === 0 && (
              <section className="form-step" data-step="0">
                <h2 tabIndex={-1} ref={headingRef}>
                  About you
                </h2>
                <div className="fields two">
                  <label>
                    Full name *
                    <input
                      name="Full name"
                      autoComplete="name"
                      required
                      value={formData['Full name']}
                      onChange={(e) => handleChange('Full name', e.target.value)}
                    />
                  </label>
                  <label>
                    Email address *
                    <input
                      name="Email address"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData['Email address']}
                      onChange={(e) => handleChange('Email address', e.target.value)}
                    />
                  </label>
                  <label>
                    Phone number
                    <input
                      name="Phone number"
                      type="tel"
                      autoComplete="tel"
                      value={formData['Phone number']}
                      onChange={(e) => handleChange('Phone number', e.target.value)}
                    />
                  </label>
                  <label>
                    Project city and ZIP code *
                    <input
                      name="Project location"
                      autoComplete="postal-code"
                      required
                      placeholder="City, ZIP code"
                      value={formData['Project location']}
                      onChange={(e) => handleChange('Project location', e.target.value)}
                    />
                  </label>
                </div>
              </section>
            )}

            {step === 1 && (
              <section className="form-step" data-step="1">
                <h2 tabIndex={-1} ref={headingRef}>
                  Your project
                </h2>
                <div className="fields">
                  <label>
                    What kind of project are you planning? *
                    <select
                      name="Project type"
                      required
                      value={formData['Project type']}
                      onChange={(e) => handleChange('Project type', e.target.value)}
                    >
                      <option value="">Select project type</option>
                      <option>Residential</option>
                      <option>Commercial</option>
                      <option>Exterior / outdoor living</option>
                      <option>Other / not sure</option>
                    </select>
                  </label>
                  <fieldset>
                    <legend>Which services are you interested in? (Select all that apply)</legend>
                    <div className="choices">
                      {SERVICE_OPTIONS.map((opt) => (
                        <label key={opt}>
                          <input
                            type="checkbox"
                            name="Services"
                            value={opt}
                            checked={formData.Services.includes(opt)}
                            onChange={() => handleCheckboxGroup('Services', opt)}
                          />{' '}
                          {opt.replace('and décor', '& décor')}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label>
                    What stage is your project in? *
                    <select
                      name="Project stage"
                      required
                      value={formData['Project stage']}
                      onChange={(e) => handleChange('Project stage', e.target.value)}
                    >
                      <option value="">Select stage</option>
                      <option>Early planning</option>
                      <option>Designing or building a new space</option>
                      <option>Renovation underway</option>
                      <option>Ready to furnish and style</option>
                      <option>Exploring options</option>
                    </select>
                  </label>
                  <label>
                    Which spaces would you like help with? *
                    <textarea
                      name="Spaces"
                      rows={3}
                      required
                      placeholder="e.g. living room, kitchen, primary bedroom, outdoor living, entire home"
                      value={formData.Spaces}
                      onChange={(e) => handleChange('Spaces', e.target.value)}
                    />
                  </label>
                </div>
              </section>
            )}

            {step === 2 && (
              <section className="form-step" data-step="2">
                <h2 tabIndex={-1} ref={headingRef}>
                  Your vision
                </h2>
                <div className="fields">
                  <fieldset>
                    <legend>What design styles are you drawn to? (Select all that apply)</legend>
                    <div className="choices">
                      {STYLE_OPTIONS.map((opt) => (
                        <label key={opt}>
                          <input
                            type="checkbox"
                            name="Style"
                            value={opt}
                            checked={formData.Style.includes(opt)}
                            onChange={() => handleCheckboxGroup('Style', opt)}
                          />{' '}
                          {opt}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label>
                    How would you like your space to feel?
                    <textarea
                      name="Desired feeling"
                      rows={4}
                      placeholder="Inviting, sophisticated, calm, dramatic, comfortable…"
                      value={formData['Desired feeling']}
                      onChange={(e) => handleChange('Desired feeling', e.target.value)}
                    />
                  </label>
                  <label>
                    Inspiration link (Pinterest, Houzz, or shared board)
                    <input
                      type="url"
                      name="Inspiration link"
                      placeholder="https://"
                      value={formData['Inspiration link']}
                      onChange={(e) => handleChange('Inspiration link', e.target.value)}
                    />
                  </label>
                </div>
              </section>
            )}

            {step === 3 && (
              <section className="form-step" data-step="3">
                <h2 tabIndex={-1} ref={headingRef}>
                  Investment &amp; timeline
                </h2>
                <div className="fields">
                  <label>
                    Anticipated overall project investment *
                    <select
                      name="Budget"
                      required
                      value={formData.Budget}
                      onChange={(e) => handleChange('Budget', e.target.value)}
                    >
                      <option value="">Select budget range</option>
                      <option>Under $15,000</option>
                      <option>$15,000–$29,999</option>
                      <option>$30,000–$49,999</option>
                      <option>$50,000–$99,999</option>
                      <option>$100,000–$249,999</option>
                      <option>$250,000+</option>
                      <option>I would appreciate guidance on establishing a budget</option>
                    </select>
                  </label>
                  <label>
                    When would you like to begin? *
                    <select
                      name="Timeline"
                      required
                      value={formData.Timeline}
                      onChange={(e) => handleChange('Timeline', e.target.value)}
                    >
                      <option value="">Select timeline</option>
                      <option>As soon as possible</option>
                      <option>Within 1–3 months</option>
                      <option>Within 3–6 months</option>
                      <option>Within 6–12 months</option>
                      <option>Flexible / researching</option>
                    </select>
                  </label>
                  <label>
                    Is there a specific completion date or milestone?
                    <input
                      name="Completion milestone"
                      placeholder="Optional"
                      value={formData['Completion milestone']}
                      onChange={(e) => handleChange('Completion milestone', e.target.value)}
                    />
                  </label>
                </div>
              </section>
            )}

            {step === 4 && (
              <section className="form-step" data-step="4">
                <h2 tabIndex={-1} ref={headingRef}>
                  Tell us more
                </h2>
                <div className="fields">
                  <label>
                    What inspired you to reach out? *
                    <textarea
                      rows={4}
                      name="Reason for reaching out"
                      required
                      placeholder="Tell us about your project, priorities, or challenges."
                      value={formData['Reason for reaching out']}
                      onChange={(e) => handleChange('Reason for reaching out', e.target.value)}
                    />
                  </label>
                  <label>
                    How did you hear about {BRAND_NAME}?
                    <select
                      name="Referral source"
                      value={formData['Referral source']}
                      onChange={(e) => handleChange('Referral source', e.target.value)}
                    >
                      <option value="">Select an option</option>
                      <option>Referral / word of mouth</option>
                      <option>Instagram or social media</option>
                      <option>Google / online search</option>
                      <option>Previous client</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <fieldset>
                    <legend>How would you like to begin? *</legend>
                    <div className="choices">
                      <label>
                        <input
                          type="radio"
                          name="Next step"
                          value="Complimentary discovery call"
                          required
                          checked={formData['Next step'] === 'Complimentary discovery call'}
                          onChange={(e) => handleChange('Next step', e.target.value)}
                        />{' '}
                        Complimentary 15-minute discovery call (phone only)
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="Next step"
                          value="Initial design consultation"
                          checked={formData['Next step'] === 'Initial design consultation'}
                          onChange={(e) => handleChange('Next step', e.target.value)}
                        />{' '}
                        Initial design consultation ($350)
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="Next step"
                          value="Not sure yet"
                          checked={formData['Next step'] === 'Not sure yet'}
                          onChange={(e) => handleChange('Next step', e.target.value)}
                        />{' '}
                        I&apos;m not sure yet
                      </label>
                    </div>
                  </fieldset>
                  <label className="consent">
                    <input
                      type="checkbox"
                      name="Contact consent"
                      value="Yes"
                      required
                      checked={formData['Contact consent']}
                      onChange={(e) => handleChange('Contact consent', e.target.checked)}
                    />{' '}
                    I agree to be contacted by {BRAND_NAME} regarding my inquiry. *
                  </label>
                </div>
              </section>
            )}

            {isReview && (
              <section className="form-step review-step" data-step="5">
                <h2 tabIndex={-1} ref={headingRef}>
                  {submitted ? 'Inquiry received' : 'Review your inquiry'}
                </h2>
                <p>
                  {submitted
                    ? `Your questionnaire details were received and sent to ${INQUIRY_EMAIL}.`
                    : 'Check your details before moving forward.'}
                </p>
                <dl className="review-details">
                  {reviewEntries.map(([name, value]) => (
                    <Fragment key={name}>
                      <dt>{name}</dt>
                      <dd>{Array.isArray(value) ? value.join(', ') : value}</dd>
                    </Fragment>
                  ))}
                </dl>
              </section>
            )}

            {status && (
              <div className="form-status" role="status" aria-live="polite">
                {status}
              </div>
            )}

            {!submitted && (
              <div className="form-actions">
                {step > 0 && (
                  <button
                    className="button outline"
                    id="back"
                    type="button"
                    disabled={submitting}
                    onClick={handleBack}
                  >
                    Back
                  </button>
                )}
                {!isReview ? (
                  <button className="button" id="next" type="button" onClick={handleNext}>
                    {step === 4 ? 'Review inquiry' : 'Continue'}
                  </button>
                ) : (
                  <button className="button" id="send" type="submit" disabled={submitting}>
                    {submitting ? 'Sending…' : 'Complete review'}
                  </button>
                )}
              </div>
            )}
          </form>
        </div>

        <aside className="consultation" aria-labelledby="consultation-title">
          <img
            src={`${ASSET_BASE}/nightstand-detail-new.jpeg`}
            width="1254"
            height="1254"
            alt="Antique brass dome lamp on a dark wood nightstand with glass dish, ceramic vase and burgundy blooms"
          />
          <div className="consultation-text">
            <h2 id="consultation-title">Initial design consultation</h2>
            <p className="consultation-rate">
              $350 <span> · Up to 90 minutes</span>
            </p>
            <p>
              By appointment, an in-person consultation to understand your space, discuss your
              vision and lifestyle, assess preliminary layout and functionality, and review scope,
              investment and next steps.
            </p>
            <p>
              <strong>50% of your consultation fee ($175) will be applied toward your design fee</strong>{' '}
              when you engage {BRAND_NAME}, sign the design agreement and pay the initial retainer
              within 30 days of the consultation.
            </p>
            <p>Consultation payment is due at booking.</p>
            <hr />
            <h3>Complimentary discovery call</h3>
            <p>
              A 15-minute phone conversation to discuss your needs and determine if we are a good
              fit. This does not include site measurements or design solutions.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
