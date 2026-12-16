"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CircleAlert,
  Copy,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type FieldName = "name" | "email" | "subject" | "message";
type FormValues = Record<FieldName, string>;
type FieldErrors = Partial<Record<FieldName, string>>;
type FormStatus =
  | "idle"
  | "submitting"
  | "success"
  | "error"
  | "mailto"
  | "manual";
type DeliveryMode = "endpoint" | "mailto" | "manual";

const FIELD_ORDER: FieldName[] = ["name", "email", "subject", "message"];
const EMPTY_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FieldName, rawValue: string): string {
  const value = rawValue.trim();

  if (!value) {
    switch (field) {
      case "name":
        return "Please enter your name.";
      case "email":
        return "Please enter your email address.";
      case "subject":
        return "Please add a subject.";
      case "message":
        return "Please write a short message.";
    }
  }

  if (field === "name" && value.length > 100) {
    return "Name must be 100 characters or fewer.";
  }

  if (
    field === "email" &&
    (value.length > 254 || !EMAIL_PATTERN.test(value))
  ) {
    return "Enter a valid email address.";
  }

  if (field === "subject" && value.length > 150) {
    return "Subject must be 150 characters or fewer.";
  }

  if (field === "message") {
    if (value.length < 10) {
      return "A little more detail helps — at least 10 characters.";
    }
    if (value.length > 4000) {
      return "Message must be 4,000 characters or fewer.";
    }
  }

  return "";
}

function validateForm(values: FormValues): FieldErrors {
  const nextErrors: FieldErrors = {};

  for (const field of FIELD_ORDER) {
    const error = validateField(field, values[field]);
    if (error) nextErrors[field] = error;
  }

  return nextErrors;
}

function buildMailto(values: FormValues) {
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(
    `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`,
  );
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

function buildManualMessage(values: FormValues) {
  return [
    `Subject: ${values.subject.trim()}`,
    `From: ${values.name.trim()} <${values.email.trim()}>`,
    "",
    values.message.trim(),
  ].join("\n");
}

async function copyToClipboard(text: string) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy selection-based copy path.
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  document.body.removeChild(textarea);
  return copied;
}

interface TextFieldProps {
  id: string;
  name: FieldName;
  label: string;
  type?: "text" | "email";
  placeholder: string;
  autoComplete: string;
  value: string;
  error?: string;
  onValueChange: (value: string) => void;
  onBlur: () => void;
}

function TextField({
  id,
  name,
  label,
  type = "text",
  placeholder,
  autoComplete,
  value,
  error,
  onValueChange,
  onBlur,
}: TextFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        required
        aria-required="true"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onValueChange(event.target.value)}
        onBlur={onBlur}
        className="form-input mt-2.5"
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-xs leading-5 text-red-300"
        >
          <CircleAlert
            aria-hidden="true"
            className="mt-0.5 h-3.5 w-3.5 shrink-0"
          />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Contact() {
  const deliveryMode: DeliveryMode = profile.contactEndpoint
    ? "endpoint"
    : profile.email
      ? "mailto"
      : "manual";

  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [manualMessage, setManualMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [lastMailto, setLastMailto] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const deliveryNote =
    deliveryMode === "endpoint"
      ? "Your message is sent straight to the configured form endpoint. A confirmation appears only after it has been accepted."
      : deliveryMode === "mailto"
        ? "No form backend is connected yet, so this form opens your email app with the message pre-filled. Nothing is sent until you press send there."
        : "Direct sending isn't connected yet. The form prepares and copies your message so you can send it to me through GitHub — nothing is sent automatically.";

  const channels = [
    {
      key: "github",
      label: "GitHub",
      value: `@${profile.github.username}`,
      description: "Projects, experiments, and code in the open.",
      href: profile.github.url,
      external: true,
      icon: (
        <SiGithub className="h-[18px] w-[18px]" aria-hidden="true" />
      ),
      iconClass: "text-zinc-100",
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      value: profile.linkedin ? "Connect on LinkedIn" : "Coming soon",
      description: profile.linkedin
        ? "Let's connect professionally."
        : "My LinkedIn profile link will be added here soon.",
      href: profile.linkedin || undefined,
      external: true,
      icon: (
        <FaLinkedinIn className="h-[15px] w-[15px]" aria-hidden="true" />
      ),
      iconClass: "text-[#8ab4f8]",
    },
    {
      key: "email",
      label: "Email",
      value: profile.email || "Coming soon",
      description: profile.email
        ? "The most direct way to reach me."
        : "A direct email address will be added here soon.",
      href: profile.email ? `mailto:${profile.email}` : undefined,
      external: false,
      icon: <Mail className="h-[18px] w-[18px]" aria-hidden="true" />,
      iconClass: "text-accent",
    },
  ];

  const updateField = (field: FieldName, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));

    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }

    if (status === "error" || status === "mailto" || status === "manual") {
      setStatus("idle");
      setFeedback("");
    }

    setCopied(false);
  };

  const blurField = (field: FieldName) => {
    if (!values[field].trim()) return;

    const error = validateField(field, values[field]);
    setErrors((previous) => ({
      ...previous,
      [field]: error || undefined,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus("idle");
      setFeedback("");
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    const payload: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    if (deliveryMode === "endpoint") {
      setStatus("submitting");
      setFeedback("");

      try {
        const response = await fetch(profile.contactEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        setStatus("success");
        setValues(EMPTY_VALUES);
        setErrors({});
      } catch {
        setStatus("error");
        setFeedback(
          "Your message could not be sent right now. Please try again in a moment.",
        );
      }
      return;
    }

    if (deliveryMode === "mailto") {
      const mailtoHref = buildMailto(payload);
      setLastMailto(mailtoHref);
      setStatus("mailto");
      setFeedback(
        "Your email app should open with your message filled in. Nothing is sent until you press send there.",
      );
      window.location.href = mailtoHref;
      return;
    }

    const message = buildManualMessage(payload);
    const copiedOk = await copyToClipboard(message);

    setManualMessage(message);
    setCopied(copiedOk);
    setStatus("manual");
    setFeedback(
      copiedOk
        ? "Nothing has been sent automatically. Your message is copied — paste it and reach out on GitHub."
        : "Nothing has been sent automatically. Copy your message below, then reach out on GitHub.",
    );
  };

  const handleCopyAgain = async () => {
    const copiedOk = await copyToClipboard(manualMessage);
    setCopied(copiedOk);
    setFeedback(
      copiedOk
        ? "Message copied. Paste it and reach out on GitHub."
        : "Clipboard access was blocked — select the text above and copy it manually.",
    );
  };

  const handleReset = () => {
    setValues(EMPTY_VALUES);
    setErrors({});
    setStatus("idle");
    setFeedback("");
    setCopied(false);
    setManualMessage("");
    setLastMailto("");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-space relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 bottom-0 h-[520px] w-[520px] rounded-full bg-accent/[0.055] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-[360px] w-[360px] rounded-full bg-[#f0a36b]/[0.04] blur-[120px]"
      />

      <div className="container-page relative">
        <SectionHeading
          id="contact-title"
          index="07"
          eyebrow="CONTACT"
          title={
            <>
              HAVE AN IDEA?{" "}
              <span className="block">
                LET&apos;S{" "}
                <em className="font-serif font-normal italic tracking-[-0.015em] text-accent">
                  BUILD IT.
                </em>
              </span>
            </>
          }
          description={profile.contact.description}
        />

        <div className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          {/* Channels */}
          <Reveal className="h-full lg:col-span-5">
            <div className="flex h-full flex-col">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                  Elsewhere on the internet
                </p>
                <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-[1.75rem]">
                  Let&apos;s stay in touch.
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                  Find my code on GitHub, or use the form for project ideas,
                  collaborations, and tech conversations.
                </p>
              </div>

              <ul className="mt-7 space-y-3">
                {channels.map((channel) => {
                  const content = (
                    <>
                      <span
                        className={cn(
                          "grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.03]",
                          channel.iconClass,
                        )}
                      >
                        {channel.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                            {channel.label}
                          </span>
                          {!channel.href ? (
                            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-zinc-500">
                              Coming soon
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-1.5 block truncate text-[15px] font-medium text-foreground">
                          {channel.value}
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-muted">
                          {channel.description}
                        </span>
                      </span>
                      {channel.href ? (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-1 h-4 w-4 shrink-0 text-zinc-500 transition-all duration-300 group-hover/channel:-translate-y-0.5 group-hover/channel:text-accent"
                        />
                      ) : null}
                    </>
                  );

                  return (
                    <li key={channel.key}>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.external ? "_blank" : undefined}
                          rel={
                            channel.external
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="group/channel flex items-start gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors duration-300 hover:border-accent/25 hover:bg-accent/[0.035] sm:p-5"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.05] bg-white/[0.012] p-4 opacity-80 sm:p-5">
                          {content}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-8">
                <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-5">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    What happens when you hit send
                  </div>
                  <p className="mt-2.5 text-[13px] leading-6 text-muted">
                    {deliveryNote}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08} className="h-full lg:col-span-7">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface p-6 sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-grid-fine opacity-30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/[0.07] blur-[90px]"
              />

              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="relative flex flex-1 flex-col items-start justify-center rounded-2xl border border-accent/20 bg-accent/[0.035] p-7 sm:p-10"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
                    <Check
                      className="h-5 w-5"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                  </span>
                  <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                    Message sent
                  </p>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-3xl">
                    Thanks for reaching out.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                    Your message was delivered successfully. I&apos;ll get back
                    to you as soon as I can.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn btn-secondary mt-7"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <div className="relative flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                        Project inquiry
                      </p>
                      <h3 className="mt-2 text-xl font-medium tracking-[-0.025em] text-foreground sm:text-2xl">
                        Tell me what&apos;s on your mind.
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-muted">
                        Share a few details about your idea, question, or
                        project.
                      </p>
                    </div>
                    <span className="pill hidden sm:inline-flex">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                      />
                      Say hello
                    </span>
                  </div>

                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    className="relative mt-8 space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField
                        id="contact-name"
                        name="name"
                        label="Name"
                        placeholder="Your name"
                        autoComplete="name"
                        value={values.name}
                        error={errors.name}
                        onValueChange={(value) =>
                          updateField("name", value)
                        }
                        onBlur={() => blurField("name")}
                      />
                      <TextField
                        id="contact-email"
                        name="email"
                        type="email"
                        label="Email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        value={values.email}
                        error={errors.email}
                        onValueChange={(value) =>
                          updateField("email", value)
                        }
                        onBlur={() => blurField("email")}
                      />
                    </div>

                    <TextField
                      id="contact-subject"
                      name="subject"
                      label="Subject"
                      placeholder="What's this about?"
                      autoComplete="off"
                      value={values.subject}
                      error={errors.subject}
                      onValueChange={(value) =>
                        updateField("subject", value)
                      }
                      onBlur={() => blurField("subject")}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <label htmlFor="contact-message" className="form-label">
                          Message
                        </label>
                        <span className="font-mono text-[9px] tracking-[0.12em] text-zinc-500">
                          {values.message.length} / 4000
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        maxLength={4000}
                        placeholder="Tell me about your idea, project, or question..."
                        value={values.message}
                        required
                        aria-required="true"
                        aria-invalid={errors.message ? true : undefined}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        onChange={(event) =>
                          updateField("message", event.target.value)
                        }
                        onBlur={() => blurField("message")}
                        className="form-input mt-2.5"
                      />
                      {errors.message ? (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-2 flex items-start gap-1.5 text-xs leading-5 text-red-300"
                        >
                          <CircleAlert
                            aria-hidden="true"
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          />
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    {status === "error" && feedback ? (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-2xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3.5 text-[13px] leading-6 text-red-200"
                      >
                        <CircleAlert
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
                        />
                        <p>
                          {feedback}{" "}
                          <a
                            href={profile.github.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-red-300/40 underline-offset-4 transition-colors hover:text-white"
                          >
                            Reach out on GitHub
                          </a>
                          .
                        </p>
                      </div>
                    ) : null}

                    {status === "mailto" && feedback ? (
                      <div
                        role="status"
                        aria-live="polite"
                        className="rounded-2xl border border-accent/20 bg-accent/[0.04] p-4 sm:p-5"
                      >
                        <div className="flex items-start gap-3">
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                            <Mail className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-foreground">
                              Your email app should be opening.
                            </p>
                            <p className="mt-1.5 text-[13px] leading-6 text-muted">
                              {feedback}
                            </p>
                            <div className="mt-3.5 flex flex-wrap gap-2.5">
                              {lastMailto ? (
                                <a
                                  href={lastMailto}
                                  className="btn btn-secondary btn-compact"
                                >
                                  Open email app again
                                </a>
                              ) : null}
                              <a
                                href={profile.github.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary btn-compact"
                              >
                                Reach out on GitHub
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5"
                                />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {status === "manual" ? (
                      <div
                        role="status"
                        aria-live="polite"
                        className="rounded-2xl border border-accent/20 bg-accent/[0.035] p-4 sm:p-5"
                      >
                        <div className="flex items-start gap-3">
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                            <Check
                              className="h-4 w-4"
                              strokeWidth={2.25}
                              aria-hidden="true"
                            />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-foreground">
                              Your message is ready — but not sent yet.
                            </p>
                            <p className="mt-1.5 text-[13px] leading-6 text-muted">
                              {feedback}
                            </p>
                            <label
                              htmlFor="manual-message"
                              className="sr-only"
                            >
                              Prepared message
                            </label>
                            <textarea
                              id="manual-message"
                              readOnly
                              rows={5}
                              value={manualMessage}
                              onFocus={(event) =>
                                event.currentTarget.select()
                              }
                              className="form-input mt-3.5 font-mono text-xs leading-5"
                            />
                            <div className="mt-3.5 flex flex-wrap gap-2.5">
                              <button
                                type="button"
                                onClick={handleCopyAgain}
                                className="btn btn-secondary btn-compact"
                              >
                                <Copy
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                {copied ? "Copied" : "Copy message"}
                              </button>
                              <a
                                href={profile.github.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary btn-compact"
                              >
                                Reach out on GitHub
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5"
                                />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {deliveryMode === "manual" ? (
                      <p className="text-[11px] leading-5 text-muted">
                        No message is sent from this page. Send Message will
                        prepare and copy your note so you can share it on
                        GitHub.
                      </p>
                    ) : null}

                    <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        aria-busy={status === "submitting"}
                        className="btn btn-primary w-full sm:w-auto"
                      >
                        {status === "submitting" ? (
                          <>
                            <span
                              aria-hidden="true"
                              className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-950/25 border-t-zinc-950 motion-reduce:animate-none"
                            />
                            Sending…
                          </>
                        ) : (
                          <>
                            <Send
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            Send Message
                          </>
                        )}
                      </button>
                      <p className="text-xs leading-5 text-zinc-400 sm:text-right">
                        All fields are required.
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
