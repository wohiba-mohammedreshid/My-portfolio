import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheckCircle,
  FiGithub,
  FiMail,
  FiSend,
} from "react-icons/fi";
import ScrollReveal from "../components/ScrollReveal";

type ContactData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormStatus = "idle" | "success" | "error" | "invalid" | "unconfigured";

const emptyForm: ContactData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const endpointPattern = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9_-]+\/?$/;

type ContactProps = {
  headingLevel?: "h1" | "h2";
};

function Contact({ headingLevel = "h2" }: ContactProps) {
  const [form, setForm] = useState<ContactData>(emptyForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [isSending, setIsSending] = useState(false);
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  const endpointIsConfigured = Boolean(
    endpoint && endpointPattern.test(endpoint),
  );
  const Heading = headingLevel;
  const Subheading = headingLevel === "h1" ? "h2" : "h3";

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      form.message.trim().length < 10
    ) {
      setStatus("invalid");
      return;
    }

    if (!endpointIsConfigured || !endpoint) {
      setStatus("unconfigured");
      return;
    }

    setIsSending(true);
    setStatus("idle");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _subject: form.subject.trim(),
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Formspree responded with status ${response.status}`);
      }

      setStatus("success");
      setForm(emptyForm);
    } catch (error) {
      console.error("Unable to submit the contact form.", error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="home-section contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="home-section-inner">
        <ScrollReveal>
          <div className="contact-heading">
            <p className="home-section-label">07 / Contact</p>
            <Heading id="contact-heading" className="home-section-title">
              Let&apos;s <span className="section-gradient">connect.</span>
            </Heading>
            <p>
              Have a project, collaboration, or opportunity in mind? Send me a
              message.
            </p>
          </div>
        </ScrollReveal>

        <div className="contact-layout">
          <ScrollReveal>
            <div className="contact-intro">
              <Subheading>Have something in mind?</Subheading>
              <p>
                I&apos;m interested in meaningful software projects,
                collaborations, and opportunities to create useful digital
                products.
              </p>
              <a className="contact-detail" href="mailto:abihowhadri@gmail.com">
                <FiMail aria-hidden="true" />
                <span>abihowhadri@gmail.com</span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
              <a
                className="contact-detail"
                href="https://github.com/wohiba-mohammedreshid"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiGithub aria-hidden="true" />
                <span>GitHub profile</span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
              {!endpointIsConfigured && (
                <p className="contact-setup-note">
                  The form needs a Formspree endpoint before it can send
                  messages. Email is available in the meantime.
                </p>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  placeholder="What would you like to discuss?"
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={6}
                  placeholder="Tell me a little about it..."
                />
              </div>
              <button
                className="contact-submit"
                type="submit"
                disabled={isSending}
              >
                {isSending ? "Sending..." : "Send message"}
                <FiSend aria-hidden="true" />
              </button>
              <div className="contact-status" role="status" aria-live="polite">
                {status === "success" && (
                  <p className="contact-status-success">
                    <FiCheckCircle aria-hidden="true" />
                    Message sent successfully.
                  </p>
                )}
                {status === "error" && (
                  <p className="contact-status-error">
                    <FiAlertCircle aria-hidden="true" />
                    Unable to send right now. Please email me directly.
                  </p>
                )}
                {status === "invalid" && (
                  <p className="contact-status-error">
                    <FiAlertCircle aria-hidden="true" />
                    Please check your entries. The message must contain at
                    least 10 characters.
                  </p>
                )}
                {status === "unconfigured" && (
                  <p className="contact-status-error">
                    <FiAlertCircle aria-hidden="true" />
                    The contact form is not configured yet. Please email me
                    directly.
                  </p>
                )}
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
