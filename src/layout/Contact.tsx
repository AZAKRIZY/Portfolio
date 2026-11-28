import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import LocalTime from "../components/LocalTime";
import SectionHeader from "../components/SectionHeader";
import { SOCIAL_LINKS } from "../constants";
import { useReveal } from "../hooks/useReveal";

// Web3Forms access keys are public by design: they only allow submitting to
// the inbox they were issued for, so it is safe to ship in client code.
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "c2557294-b0fc-46c3-93f0-443180232554";

type FormData = { name: string; email: string; message: string };
type Status = "idle" | "sending" | "success" | "error";

const EMPTY_FORM: FormData = { name: "", email: "", message: "" };

const sendContactMessage = async ({ name, email, message }: FormData) => {
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `New Contact from ${name}`,
      from_name: name,
      replyto: email,
      name,
      email,
      message,
    }),
  });
  const result = await response.json();
  return response.ok && result.success === true;
};

const STATUS_MESSAGES: Partial<Record<Status, string>> = {
  success: "Message sent. I'll get back to you soon.",
  error: "The message didn't go through. Please try again.",
};

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const sent = await sendContactMessage(formData);
      setStatus(sent ? "success" : "error");
      if (sent) setFormData(EMPTY_FORM);
    } catch (error) {
      console.error("Contact form submit failed:", error);
      setStatus("error");
    }
  };

  const isSending = status === "sending";

  const statusMessage = STATUS_MESSAGES[status];

  return (
    <section id="contact" ref={sectionRef} className="section">
      <SectionHeader index="04" label="Contact" title={["Let's", "Talk"]} />
      <div className="contact-layout">
        <aside className="contact-aside">
          <p className="contact-lead reveal">
            Have a project in mind or a question? Send a message and I'll reply from Madagascar.
          </p>
          <LocalTime className="glass-pill time-pill reveal" />
          <ul className="contact-socials reveal">
            {SOCIAL_LINKS.map(({ name, url }) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {name} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="field reveal">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              autoComplete="name"
              required
            />
          </div>

          <div className="field reveal">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>

          <div className="field reveal">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project"
              rows={4}
              required
            />
          </div>

          <div className="contact-submit reveal">
            <button type="submit" disabled={isSending} className="pill-button">
              {isSending ? "Sending…" : "Send message"} <span aria-hidden="true">→</span>
            </button>
            {statusMessage && (
              <p role="status" className={`form-status is-${status}`}>
                {statusMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
