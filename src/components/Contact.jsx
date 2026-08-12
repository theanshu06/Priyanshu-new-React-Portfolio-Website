import { useState, useEffect } from 'react';

// Paste the Web App URL you get after deploying the Apps Script (see setup notes).
const SHEET_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxsR0QfAicKnvdiExYIzTcp5llr8XQ-EVZd81zAB-yEZTOOpW7Xk1LlQrH4yeWWtw4DqA/exec';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 10000);
    return () => clearTimeout(timer);
  }, [sent]);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const payload = {
      firstName: form.firstName.value,
      lastName: form.lastName.value,
      email: form.email.value,
      message: form.message.value,
    };

    setSending(true);
    try {
      await fetch(SHEET_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload),
      });
      setSent(true);
      form.reset();
    } catch (err) {
      console.error('Failed to submit contact form', err);
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="contact-grid">
        <div className="contact-info">
          <span className="contact-eyebrow">Contact</span>
          <h2>Send me a message</h2>
          <p>
            Got a question, an idea, or just want to say hi? Drop a message
            below and I'll get back to you.
          </p>
          <div className="contact-direct">
            <a href="mailto:theanshu415@gmail.com">theanshu415@gmail.com</a>
            <a href="tel:+916205644980">+91 6205644980</a>
          </div>
          <div className="contact-socials">
            <a href="https://www.linkedin.com/in/priyanshu-singh-365760223/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
            <a href="https://www.youtube.com/@theanshu07/videos" target="_blank" rel="noopener noreferrer" aria-label="YouTube">yt</a>
            <a href="https://www.instagram.com/theanshu07/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram">ig</a>
          </div>
        </div>

        <div className="contact-form-wrap">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="firstName">First Name</label>
                <input id="firstName" name="firstName" type="text" placeholder="John" required />
              </div>
              <div className="field">
                <label htmlFor="lastName">Last Name</label>
                <input id="lastName" name="lastName" type="text" placeholder="Doe" required />
              </div>
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Write your message..." rows="5" required />
            </div>
            <button type="submit" disabled={sending}>
              {sending ? 'Sending…' : 'Send Message →'}
            </button>
            {sent && (
              <p className="form-msg" style={{ display: 'block' }}>
                Your request has been sent, I will contact you very soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
