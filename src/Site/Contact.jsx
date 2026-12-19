import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Mail, MapPin, Navigation, Phone, Star } from "lucide-react";
import { toast } from "sonner";
import { InstagramIcon, WhatsAppIcon } from "./Socialicons";
import { BUSINESS, MAPS_DIRECTIONS, MARBLE_SERVICES } from "../data/site";
import { buildInquiryMessage, openWhatsAppMessage, whatsappUrl } from "../lib/whatsapp";

const QUICK_SERVICES = [
  "Marble Floor Polishing",
  "Italian Marble Polishing",
  "Granite Floor Polishing",
  "Kota Stone Polishing",
  "Deep Floor Cleaning",
];

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  location: "",
  service: "",
  areaSqft: "",
  message: "",
  website: "",
};

const normalizeIndianPhone = (raw) =>
  raw.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, "");

const validate = (f) => {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name (at least 2 characters).";
  if (f.phone.trim() && !/^[6-9]\d{9}$/.test(normalizeIndianPhone(f.phone))) {
    e.phone = "Enter a valid 10-digit Indian mobile number starting with 6–9.";
  }
  if (!f.location.trim()) e.location = "Please enter your location.";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
    e.email = "Enter a valid email address.";
  }
  if (f.areaSqft.trim()) {
    const n = Number(f.areaSqft.trim());
    if (!Number.isFinite(n) || n < 10 || n > 1000000) {
      e.areaSqft = "Enter an area between 10 and 1,000,000 sq. ft.";
    }
  }
  return e;
};

const Field = ({ id, label, error, required, children }) => (
  <div>
    <label htmlFor={id} className="text-xs font-bold uppercase tracking-[0.14em] text-[#262D27]/85">
      {label}
      {required && <span className="text-[#9B8265]"> *</span>}
    </label>
    {children}
    {error && (
      <p role="alert" data-testid={`contact-error-${id}`} className="mt-1.5 text-xs font-semibold text-[#9E2A2B]">
        {error}
      </p>
    )}
  </div>
);

const inputCls =
  "mt-2 block w-full rounded-xl border border-[#B3A999]/55 bg-white px-4 py-3 text-sm text-[#262D27] outline-none transition-[border-color,box-shadow] placeholder:text-[#262D27]/45 focus:border-[#242729] focus:ring-2 focus:ring-[#242729]/25 sm:text-base";

const InfoRow = ({ icon, label, children }) => (
  <div className="flex gap-3.5 border-t border-[#FAF9F4]/15 py-4">
    <span className="mt-0.5 text-[#B3A999]" aria-hidden="true">
      {icon}
    </span>
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E9E4D8]/75">{label}</p>
      <div className="mt-1 text-sm text-[#FAF9F4] sm:text-base">{children}</div>
    </div>
  </div>
);

export default function Contact({ preselectedService = "", prefillNote = "" }) {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [composedUrl, setComposedUrl] = useState("");

  useEffect(() => {
    if (!preselectedService && !prefillNote) return;
    setF((prev) => ({
      ...prev,
      service: preselectedService || prev.service,
      message: prefillNote || prev.message,
    }));
  }, [preselectedService, prefillNote]);

  const set = (k) => (e) => {
    const val = e.target.value;
    setF((p) => ({ ...p, [k]: val }));
    if (errors[k]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[k];
        return next;
      });
    }
  };

  const completedSteps = useMemo(() => {
    let step = 1;
    if (f.service) step = 2;
    if (f.location.trim() && f.name.trim().length >= 2) {
      step = 3;
    }
    return step;
  }, [f.name, f.location, f.service]);

  const submit = (e) => {
    e.preventDefault();
    if (f.website.trim()) return; // Honeypot spam trap
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const msg = buildInquiryMessage(f);
    const url = whatsappUrl(msg);
    setComposedUrl(url);
    openWhatsAppMessage(msg);
    toast("WhatsApp message prepared", {
      description: "WhatsApp is opening with your details. Please tap Send inside WhatsApp to share your enquiry.",
    });
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="bg-[#FAF9F4] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] overflow-hidden rounded-3xl border border-[#E9E4D8] bg-white shadow-[0_18px_48px_-20px_rgba(23,61,50,0.18)] lg:grid-cols-12">
        <div className="bg-[#242729] p-6 text-[#FAF9F4] sm:p-9 lg:col-span-5 lg:p-10">
          <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B3A999]">
            <span className="h-px w-8 bg-[#B3A999]" aria-hidden="true" />
            Contact &amp; Free Estimate
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Get in Touch
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#E9E4D8]">
            Share your floor details for marble, granite, Kota stone, or mosaic polishing in Hyderabad.
          </p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#B3A999]">
            {BUSINESS.name}
          </p>

          <div className="mt-8">
            <InfoRow icon={<Phone className="h-5 w-5" />} label="Phone">
              <a href={BUSINESS.phoneHref} data-testid="contact-phone-link" className="hover:underline">
                {BUSINESS.phoneDisplay}
              </a>
            </InfoRow>
            <InfoRow icon={<WhatsAppIcon className="h-5 w-5" />} label="WhatsApp">
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-whatsapp-link"
                className="hover:underline"
              >
                {BUSINESS.whatsappDisplay}
              </a>
            </InfoRow>
            <InfoRow icon={<Mail className="h-5 w-5" />} label="Email">
              <a href={`mailto:${BUSINESS.email}`} data-testid="contact-email-link" className="break-all hover:underline">
                {BUSINESS.email}
              </a>
            </InfoRow>
            <InfoRow icon={<MapPin className="h-5 w-5" />} label="Address">
              <address className="not-italic leading-relaxed text-[#FAF9F4]" data-testid="contact-address">
                {BUSINESS.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-directions-link"
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9E4D8] underline underline-offset-4 hover:text-white"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                Get Directions
              </a>
            </InfoRow>
            <InfoRow icon={<InstagramIcon className="h-5 w-5" />} label="Instagram">
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-instagram-link"
                className="hover:underline"
              >
                {BUSINESS.instagramHandle}
              </a>
            </InfoRow>
            <InfoRow icon={<Star className="h-5 w-5" />} label="Google Review">
              <a
                href={BUSINESS.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-review-link"
                className="hover:underline"
              >
                Leave a Google Review
              </a>
            </InfoRow>
          </div>
        </div>

        <form
          onSubmit={submit}
          noValidate
          data-testid="contact-form"
          className="grid gap-4 bg-white p-6 sm:grid-cols-2 sm:p-9 lg:col-span-7 lg:p-10"
        >
          <div className="sm:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9B8265]">
                WhatsApp Enquiry Composer · Step {completedSteps} of 3
              </span>
              <span className="text-xs text-[#262D27]/70">No account needed</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E9E4D8]" aria-hidden="true">
              <div
                className="h-full rounded-full bg-[#242729] transition-all duration-300"
                style={{ width: `${(completedSteps / 3) * 100}%` }}
              />
            </div>
            <h3 className="mt-4 font-serif text-3xl text-[#262D27]">Request a Floor Inspection</h3>
            <p className="mt-1.5 text-sm text-[#262D27]/80">
              Fill in your details below to compose a pre-filled WhatsApp enquiry message.
            </p>
          </div>

          <div className="sm:col-span-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#262D27]/75">
              Quick service selection
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {QUICK_SERVICES.map((svcName) => {
                const active = f.service === svcName;
                return (
                  <button
                    key={svcName}
                    type="button"
                    onClick={() => {
                      setF((p) => ({ ...p, service: svcName }));
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.service;
                        return next;
                      });
                    }}
                    className={`min-h-10 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#242729] bg-[#242729] text-[#FAF9F4]"
                        : "border-[#E9E4D8] bg-[#FAF9F4] text-[#262D27] hover:border-[#242729]"
                    }`}
                  >
                    {svcName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Honeypot field to deter automated spam submissions */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={f.website}
              onChange={set("website")}
            />
          </div>

          <Field id="name" label="Your name" required error={errors.name}>
            <input
              id="name"
              autoComplete="name"
              value={f.name}
              onChange={set("name")}
              className={inputCls}
              placeholder="Full name"
              data-testid="contact-name-input"
            />
          </Field>

          <Field id="phone" label="Phone number (optional)" error={errors.phone}>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={f.phone}
              onChange={set("phone")}
              className={inputCls}
              placeholder="10-digit mobile number"
              data-testid="contact-phone-input"
            />
          </Field>

          <Field id="service" label="Service (optional)" error={errors.service}>
            <select
              id="service"
              value={f.service}
              onChange={set("service")}
              className={inputCls}
              data-testid="contact-service-select"
            >
              <option value="">Choose a service</option>
              {MARBLE_SERVICES.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </Field>

          <Field id="location" label="Location" required error={errors.location}>
            <input
              id="location"
              autoComplete="address-level2"
              value={f.location}
              onChange={set("location")}
              className={inputCls}
              placeholder="Your locality in Hyderabad"
              data-testid="contact-location-input"
            />
          </Field>

          <Field id="areaSqft" label="Approximate area (sq. ft.)" error={errors.areaSqft}>
            <input
              id="areaSqft"
              type="number"
              min="10"
              max="1000000"
              inputMode="numeric"
              value={f.areaSqft}
              onChange={set("areaSqft")}
              className={inputCls}
              placeholder="e.g. 1200"
              data-testid="contact-area-input"
            />
          </Field>

          <div className="sm:col-span-2">
            <Field id="email" label="Email (optional)" error={errors.email}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={f.email}
                onChange={set("email")}
                className={inputCls}
                placeholder="name@example.com"
                data-testid="contact-email-input"
              />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field id="message" label="Message & locality details">
              <textarea
                id="message"
                rows={3}
                value={f.message}
                onChange={set("message")}
                className={`${inputCls} resize-y`}
                placeholder="Tell us your locality in Hyderabad, stone type, and floor condition..."
                data-testid="contact-message-input"
              />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              data-testid="contact-submit-btn"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#9B8265] px-8 text-sm font-semibold text-[#FAF9F4] shadow-sm hover:bg-[#80694F] sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Send via WhatsApp
            </button>

            <p className="mt-3 text-xs leading-relaxed text-[#262D27]/75">
              Your details are not stored on this website. Clicking Send via WhatsApp opens WhatsApp so you can review,
              attach floor photos if you wish, and press Send.
            </p>

            {composedUrl && (
              <div
                role="status"
                data-testid="contact-whatsapp-ready"
                className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#242729]/25 bg-[#E9E4D8]/50 p-4 text-xs text-[#262D27]"
              >
                <span className="flex items-center gap-2 font-semibold text-[#242729]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  WhatsApp message ready — press Send inside WhatsApp to complete your enquiry.
                </span>
                <a
                  href={composedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-whatsapp-prepared-link"
                  className="font-bold text-[#9B8265] underline underline-offset-4"
                >
                  Open WhatsApp again →
                </a>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
