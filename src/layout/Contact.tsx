import { useState, type ChangeEvent, type FormEvent } from "react";
import Button from "../components/Button";
import TitleHeader from "../components/TitleHeader";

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

const Contact = () => {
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

  return (
    <section id="contact" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Get in Touch – Let's Connect"
          sub="💬 Have questions or ideas? Let's talk! 🚀"
        />
        <div className="mt-16">
          <div className="flex-center card-border rounded-xl p-10">
            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-7">
              <div>
                <label htmlFor="name">Your name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="What's your good name?"
                  required
                />
              </div>

              <div>
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="What's your email address?"
                  required
                />
              </div>

              <div>
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can I help you?"
                  rows={5}
                  required
                />
              </div>

              {status === "success" && (
                <div className="bg-green-500/10 border border-green-500/20 text-green-500 text-sm p-3 rounded-lg">
                  ✓ Message sent successfully! I'll get back to you soon.
                </div>
              )}
              {status === "error" && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-lg">
                  ✗ Failed to send message. Please try again.
                </div>
              )}

              <Button
                type="submit"
                disabled={isSending}
                text={isSending ? "sending..." : "send"}
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
