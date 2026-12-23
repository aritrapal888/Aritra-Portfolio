import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { SITE_META } from "../../data/site";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildComposeUrls(values: FormValues) {
  const formattedBody = [
    `From: ${values.name.trim()} (${values.email.trim()})`,
    "",
    values.message.trim(),
  ].join("\n");

  const encodedTo = encodeURIComponent(SITE_META.contactEmail);
  const encodedSubject = encodeURIComponent(values.subject.trim());
  const encodedBody = encodeURIComponent(formattedBody);

  return {
    gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSubject}&body=${encodedBody}`,
    mailtoUrl: `mailto:${SITE_META.contactEmail}?subject=${encodedSubject}&body=${encodedBody}`,
  };
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject.";
  }
  if (!values.message.trim()) {
    errors.message = "Please enter a message.";
  }
  return errors;
}

/**
 * Contact section (#contact) on a crisp white editorial surface.
 * Combines direct Email / GitHub / LinkedIn access with a validated Gmail compose
 * draft builder that hands off cleanly to Gmail without falsely claiming delivery.
 */
export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [composeReadyUrl, setComposeReadyUrl] = useState<{
    gmailUrl: string;
    mailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.contactEmail);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (composeReadyUrl) {
      setComposeReadyUrl(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setComposeReadyUrl(null);
      return;
    }

    const urls = buildComposeUrls(values);
    setErrors({});
    setComposeReadyUrl(urls);
    window.open(urls.gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Section
      id="contact"
      tone="light"
      ariaLabel="Contact Aritra Pal"
      className="!bg-white"
    >
      <Container className="space-y-12">
        <Reveal>
          <SectionHeader
            tone="light"
            eyebrow="Contact"
            title="Connect, collaborate, or start a conversation."
            description="Reach out directly by email for software engineering, AI & ML projects, or creative collaboration—or connect on GitHub and LinkedIn."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left 5 columns: Direct Verified Contact Channels */}
          <Reveal delay={0.05} className="min-w-0 space-y-5 lg:col-span-5">
            <div className="rounded-[var(--radius-sharp)] border border-black/12 bg-[#f7f7f5]">
              <div className="flex items-center justify-between border-b border-black/10 px-5 py-3 font-mono text-[10px] tracking-[0.14em] text-[#52555e] uppercase">
                <span>Direct Channels</span>
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-vermilion" />
              </div>

              <div className="divide-y divide-black/10">
                {/* Primary Email + Copy Trigger */}
                <div className="space-y-3 px-5 py-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] text-[#686b73] uppercase">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3 w-3 text-vermilion" aria-hidden="true" />
                      <span>Email</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={`Copy email address ${SITE_META.contactEmail}`}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-[2px] border border-black/12 bg-white px-2 py-0.5 text-[10px] text-[#4b4e57] transition-colors hover:border-vermilion hover:text-[#111216] focus-visible:outline-vermilion"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-3 w-3 text-vermilion"
                            aria-hidden="true"
                          />
                          <span className="text-[#111216]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={`mailto:${SITE_META.contactEmail}`}
                    className="group inline-flex max-w-full items-center gap-2 font-display text-lg font-semibold tracking-[-0.02em] text-[#111216] transition-colors hover:text-vermilion focus-visible:outline-vermilion sm:text-xl"
                  >
                    <span className="truncate">{SITE_META.contactEmail}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#686b73] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                {/* GitHub */}
                <a
                  href={SITE_META.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white focus-visible:outline-vermilion"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] border border-black/12 bg-white text-[#111216] transition-colors group-hover:border-vermilion">
                      <GitHubIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.12em] text-[#686b73] uppercase">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-medium text-[#111216]">
                        github.com/aritrapal888
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#686b73] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
                    aria-hidden="true"
                  />
                </a>

                {/* LinkedIn */}
                <a
                  href={SITE_META.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white focus-visible:outline-vermilion"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] border border-black/12 bg-white text-[#111216] transition-colors group-hover:border-vermilion">
                      <LinkedInIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.12em] text-[#686b73] uppercase">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-medium text-[#111216]">
                        Aritra Pal
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#686b73] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#52555e]">
              {SITE_META.college} · {SITE_META.degree}
            </p>
          </Reveal>

          {/* Right 7 columns: Validated Gmail Compose Draft Builder */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <div className="relative rounded-[4px] border border-black/15 bg-[#0b0c10] p-2 text-ink-primary shadow-[0_24px_60px_-20px_rgba(9,9,11,0.42)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-vermilion/85"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b border-vermilion/85"
              />

              <form
                noValidate
                onSubmit={handleSubmit}
                aria-label="Draft a Gmail message to Aritra Pal"
                className="divide-y divide-white/10 rounded-[2px] border border-white/12 bg-[#111218]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-ink-primary uppercase">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-vermilion"
                    />
                    <span>Compose via Gmail</span>
                  </div>
                  <span className="font-mono text-[10px] text-ink-muted">
                    To: {SITE_META.contactEmail}
                  </span>
                </div>

                <div className="space-y-4 p-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[10px] tracking-[0.12em] text-ink-secondary uppercase"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleFieldChange("name", e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        placeholder="Your name"
                        className="w-full rounded-[2px] border border-white/15 bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-vermilion focus:outline-none"
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="font-mono text-[11px] text-vermilion"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[10px] tracking-[0.12em] text-ink-secondary uppercase"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        placeholder="you@example.com"
                        className="w-full rounded-[2px] border border-white/15 bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-vermilion focus:outline-none"
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="font-mono text-[11px] text-vermilion"
                        >
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-[10px] tracking-[0.12em] text-ink-secondary uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) =>
                        handleFieldChange("subject", e.target.value)
                      }
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? "contact-subject-error" : undefined
                      }
                      placeholder="Project inquiry, collaboration, or hello"
                      className="w-full rounded-[2px] border border-white/15 bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-vermilion focus:outline-none"
                    />
                    {errors.subject ? (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="font-mono text-[11px] text-vermilion"
                      >
                        {errors.subject}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[10px] tracking-[0.12em] text-ink-secondary uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) =>
                        handleFieldChange("message", e.target.value)
                      }
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      placeholder="Write your message here..."
                      className="w-full resize-y rounded-[2px] border border-white/15 bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-vermilion focus:outline-none"
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="font-mono text-[11px] text-vermilion"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-3 bg-canvas/60 px-6 py-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] leading-relaxed text-ink-muted">
                      Opens Gmail compose pre-filled for{" "}
                      <span className="text-ink-secondary">
                        {SITE_META.contactEmail}
                      </span>{" "}
                      so you can review and send it directly.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-sharp)] bg-ink-primary px-5 py-2.5 font-mono text-xs font-medium tracking-[0.08em] text-canvas uppercase transition-colors hover:bg-vermilion hover:text-ink-primary focus-visible:outline-vermilion"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Gmail</span>
                    </button>
                  </div>

                  {composeReadyUrl ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px]"
                    >
                      <span className="text-ink-secondary">
                        Draft prepared for Gmail — review and send in your Gmail
                        tab.
                      </span>
                      <div className="flex items-center gap-4">
                        <a
                          href={composeReadyUrl.gmailUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-vermilion underline-offset-4 hover:underline"
                        >
                          <span>Open Gmail</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                        <a
                          href={composeReadyUrl.mailtoUrl}
                          className="text-ink-secondary underline-offset-4 hover:text-ink-primary hover:underline"
                        >
                          Use Mail App
                        </a>
                      </div>
                    </div>
                  ) : null}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
