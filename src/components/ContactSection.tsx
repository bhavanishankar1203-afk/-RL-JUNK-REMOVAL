import {useEffect, useRef, useState, type ChangeEvent, type FormEvent} from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  ImagePlus,
  Info,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {BUSINESS_INFO, SERVICE_OPTIONS} from '../data/siteData';
import {
  buildMailtoHref,
  buildQuoteSummaryText,
  formatFileSize,
  validatePhotoFile,
  validateQuoteForm,
  type QuoteFormErrors,
  type QuoteFormValues,
} from '../utils/quoteForm';
import {Reveal} from './Reveal';

interface ContactSectionProps {
  selectedService: string;
}

const INITIAL_VALUES: QuoteFormValues = {
  fullName: '',
  phone: '',
  email: '',
  service: '',
  location: '',
  description: '',
};

export function ContactSection({selectedService}: ContactSectionProps) {
  const [values, setValues] = useState<QuoteFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [photo, setPhoto] = useState<{file: File; previewUrl: string} | null>(null);
  const [draftReady, setDraftReady] = useState<QuoteFormValues | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({...prev, service: selectedService}));
      setErrors((prev) => ({...prev, service: undefined}));
      setDraftReady(null);
    }
  }, [selectedService]);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const updateField = <K extends keyof QuoteFormValues>(key: K, value: QuoteFormValues[K]) => {
    setValues((prev) => ({...prev, [key]: value}));
    if (errors[key]) {
      setErrors((prev) => ({...prev, [key]: undefined}));
    }
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const validationError = validatePhotoFile(file);
    if (validationError) {
      setErrors((prev) => ({...prev, photo: validationError}));
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      return;
    }

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    const nextUrl = URL.createObjectURL(file);
    previewUrlRef.current = nextUrl;
    setPhoto({file, previewUrl: nextUrl});
    setErrors((prev) => ({...prev, photo: undefined}));
  };

  const clearPhoto = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setPhoto(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setErrors((prev) => ({...prev, photo: undefined}));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateQuoteForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const target = document.getElementById(`quote-${firstKey}`);
      target?.focus();
      return;
    }

    setErrors({});
    setCopied(false);
    setDraftReady({...values});
  };

  const handleCopySummary = async () => {
    if (!draftReady) {
      return;
    }
    const text = buildQuoteSummaryText(draftReady, photo?.file.name);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleEditForm = () => {
    setDraftReady(null);
    setCopied(false);
  };

  const underlineInput =
    'mt-1 block w-full border-0 border-b bg-transparent px-0 py-3 text-[15px] text-[#111613] placeholder:text-[#7c847e] transition-colors focus:border-[#0f2c21] focus:outline-none focus:ring-0';

  return (
    <section id="contact" className="scroll-mt-20 bg-[#f6f4ee] py-20 text-[#111613] sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Deep forest architectural contact card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-[#0f2c21] p-8 text-white sm:p-10">
              <div>
                <div className="mb-7 inline-flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-white p-1 shadow-md">
                  <img
                    src={BUSINESS_INFO.logoUrl}
                    alt="RL Junk Removal logo"
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="text-sm font-medium text-[#b5f23a]">Contact</p>
                <h2 className="mt-3 font-display text-[clamp(2.15rem,3.6vw,3.15rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
                  Let&rsquo;s Get Your
                  <br />
                  Project Moving.
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-white/78">
                  Tell us what you need help with. Reach out directly by phone, email, or the
                  request builder.
                </p>
              </div>

              <div className="mt-12 space-y-6 border-t border-white/15 pt-8">
                <div>
                  <p className="text-xs font-medium tracking-[0.04em] text-white/55">Phone</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 block font-display text-[clamp(1.65rem,2.5vw,2.1rem)] font-extrabold tracking-[-0.03em] text-[#b5f23a] transition-colors hover:text-white tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-[0.04em] text-white/55">Email</p>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="mt-1 block font-display text-lg font-bold tracking-tight text-white transition-colors hover:text-[#b5f23a] break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>

                <div className="flex items-center gap-2 text-sm text-white/75">
                  <MapPin className="h-4 w-4 shrink-0 text-[#b5f23a]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.location}</span>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#b5f23a] px-6 py-3.5 text-sm font-bold text-[#09120e] transition-colors hover:bg-[#c5f75b] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Us</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Sleek minimalist underline estimate form */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-center rounded-2xl bg-white p-7 sm:p-11">
              {!draftReady ? (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#111613]">
                    Request a Free Quote
                  </h3>
                  <p className="mt-1.5 text-sm text-[#555e58]">
                    Prepares a validated project summary for{' '}
                    <span className="font-semibold text-[#111613]">{BUSINESS_INFO.email}</span>.
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="quote-fullName" className="block text-xs font-semibold tracking-[0.02em] text-[#2b342e]">
                        Full name <span className="text-[#b91c1c]">*</span>
                      </label>
                      <input
                        id="quote-fullName"
                        type="text"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                        placeholder="Your name"
                        className={`${underlineInput} ${errors.fullName ? 'border-[#b91c1c]' : 'border-[#111613]/20'}`}
                      />
                      {errors.fullName && (
                        <p id="error-fullName" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-phone" className="block text-xs font-semibold tracking-[0.02em] text-[#2b342e]">
                        Phone number <span className="text-[#b91c1c]">*</span>
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        placeholder="(865) 555-0100"
                        className={`${underlineInput} ${errors.phone ? 'border-[#b91c1c]' : 'border-[#111613]/20'}`}
                      />
                      {errors.phone && (
                        <p id="error-phone" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-email" className="block text-xs font-semibold tracking-[0.02em] text-[#2b342e]">
                        Email address <span className="text-[#b91c1c]">*</span>
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="you@example.com"
                        className={`${underlineInput} ${errors.email ? 'border-[#b91c1c]' : 'border-[#111613]/20'}`}
                      />
                      {errors.email && (
                        <p id="error-email" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-service" className="block text-xs font-semibold tracking-[0.02em] text-[#2b342e]">
                        Service required <span className="text-[#b91c1c]">*</span>
                      </label>
                      <select
                        id="quote-service"
                        value={values.service}
                        onChange={(e) => updateField('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'error-service' : undefined}
                        className={`${underlineInput} cursor-pointer ${errors.service ? 'border-[#b91c1c]' : 'border-[#111613]/20'}`}
                      >
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p id="error-service" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6">
                    <label htmlFor="quote-location" className="block text-xs font-semibold tracking-[0.02em] text-[#2b342e]">
                      Project location <span className="text-[#b91c1c]">*</span>
                    </label>
                    <input
                      id="quote-location"
                      type="text"
                      autoComplete="street-address"
                      value={values.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={errors.location ? 'error-location' : undefined}
                      placeholder="Maryville, TN or street area"
                      className={`${underlineInput} ${errors.location ? 'border-[#b91c1c]' : 'border-[#111613]/20'}`}
                    />
                    {errors.location && (
                      <p id="error-location" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div className="mt-6">
                    <label htmlFor="quote-description" className="block text-xs font-semibold tracking-[0.02em] text-[#2b342e]">
                      Project description <span className="text-[#b91c1c]">*</span>
                    </label>
                    <textarea
                      id="quote-description"
                      rows={3}
                      value={values.description}
                      onChange={(e) => updateField('description', e.target.value)}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? 'error-description' : undefined}
                      placeholder="Tell us about the items, space, or outdoor work you need help with."
                      className={`${underlineInput} resize-y ${errors.description ? 'border-[#b91c1c]' : 'border-[#111613]/20'}`}
                    />
                    {errors.description && (
                      <p id="error-description" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-6">
                    <label htmlFor="quote-photo" className="block text-xs font-semibold tracking-[0.02em] text-[#2b342e]">
                      Optional project photo
                    </label>
                    <div className="mt-2">
                      <input
                        ref={fileInputRef}
                        id="quote-photo"
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                        onChange={handlePhotoChange}
                        className="sr-only"
                      />
                      {!photo ? (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-dashed border-[#111613]/25 bg-[#f6f4ee]/60 px-4 py-3.5 text-sm font-medium text-[#2b342e] transition-colors hover:border-[#0f2c21] hover:bg-[#f6f4ee] cursor-pointer"
                        >
                          <ImagePlus className="h-4 w-4 text-[#3f6a0b]" aria-hidden="true" />
                          <span>Attach a photo (JPG, PNG, WebP, HEIC — max 10 MB)</span>
                        </button>
                      ) : (
                        <div className="flex items-center justify-between gap-4 rounded-xl border border-[#111613]/15 bg-[#f6f4ee] p-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <img
                              src={photo.previewUrl}
                              alt={`Selected project photo: ${photo.file.name}`}
                              className="h-12 w-12 shrink-0 rounded-lg object-cover"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-[#111613]">
                                {photo.file.name}
                              </p>
                              <p className="text-xs text-[#555e58] tabular-nums">
                                {formatFileSize(photo.file.size)}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={clearPhoto}
                            aria-label="Remove selected photo"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#555e58] transition-colors hover:bg-[#fee2e2] hover:text-[#991b1b] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                    {errors.photo && (
                      <p className="mt-1.5 text-xs font-medium text-[#b91c1c]">{errors.photo}</p>
                    )}
                  </div>

                  <div className="mt-8 flex flex-col gap-3.5">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#b5f23a] px-7 py-4 text-sm font-extrabold tracking-[-0.01em] text-[#09120e] transition-all duration-150 hover:bg-[#c5f75b] hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>Request My Free Quote</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="flex items-start gap-2 text-xs leading-relaxed text-[#5c655f]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3f6a0b]" aria-hidden="true" />
                      <span>
                        Online submission is not yet wired to a mail server. Submitting validates
                        your details and builds a ready-to-send email draft for{' '}
                        {BUSINESS_INFO.email}.
                      </span>
                    </p>
                  </div>
                </form>
              ) : (
                <div data-testid="quote-draft-panel" className="space-y-6">
                  <div>
                    <p className="text-sm font-medium text-[#3f6a0b]">Draft Ready</p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#111613]">
                      Your Request Has Not Been Sent Yet
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4b544e]">
                      Because direct web-form delivery is not connected to a mail backend yet, send
                      these prepared details via email or call us directly so RL Junk Removal
                      receives them right away.
                    </p>
                  </div>

                  <pre className="max-h-60 overflow-auto whitespace-pre-wrap rounded-xl bg-[#f6f4ee] p-5 font-sans text-sm leading-relaxed text-[#1f2622]">
                    {buildQuoteSummaryText(draftReady, photo?.file.name)}
                  </pre>

                  {photo && (
                    <p className="flex items-start gap-2 rounded-xl bg-[#f6f4ee] px-4 py-3 text-xs leading-relaxed text-[#3d4540]">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3f6a0b]" aria-hidden="true" />
                      <span>
                        Email links cannot attach files automatically. Please attach{' '}
                        <strong className="font-semibold text-[#111613]">{photo.file.name}</strong>{' '}
                        in your email app before pressing send.
                      </span>
                    </p>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={buildMailtoHref(BUSINESS_INFO.email, draftReady, photo?.file.name)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#b5f23a] px-6 py-3.5 text-sm font-bold text-[#09120e] transition-colors hover:bg-[#c5f75b] whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Email Draft</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#111613]/25 px-6 py-3.5 text-sm font-semibold text-[#111613] transition-colors hover:border-[#09120e] hover:bg-[#f6f4ee] cursor-pointer whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Copied Details</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>

                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#09120e] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f2c21] whitespace-nowrap"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleEditForm}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#4b544e] underline underline-offset-4 transition-colors hover:text-[#111613] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit request details</span>
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
