import { useState } from 'react';
import { contact, whatsappLink } from '@/data/site';

const needs = [
  ['A business website', 'a business website'],
  ['An online store', 'an online store'],
  ['A custom system', 'a custom system'],
  ['A WordPress plugin', 'a WordPress plugin'],
  ['A full-time hire', 'a full-time role'],
];

const Contact = () => {
  const [need, setNeed] = useState(needs[0][1]);
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);

  const message = `Hi Ziad, I'd like to talk to you about ${need}.${details.trim() ? `\n\n${details.trim()}` : ''}`;
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(`About ${need}`)}&body=${encodeURIComponent(message)}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked: fall back to opening the mail app.
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section id="contact" className="section bg-gold text-ink">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="flex flex-col">
          <h2 className="display section-title">Tell me what you need built</h2>
          <p className="mt-6 max-w-[38ch] text-xl leading-snug">
            I’m available for new projects and usually reply on WhatsApp within hours.
          </p>
          <dl className="contact-list mt-10 lg:mt-auto">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${contact.email}`} className="link-bar mr-3 break-all">{contact.email}</a>
                <button type="button" onClick={copyEmail} className="py-1 underline underline-offset-4 hover:no-underline">
                  <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd><a href={`tel:${contact.phone}`} className="link-bar">{contact.phoneLabel}</a></dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="link-bar">zeyad-elbadawi</a></dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd><a href={contact.github} target="_blank" rel="noopener noreferrer" className="link-bar">zeyadelbadawi</a></dd>
            </div>
          </dl>
        </div>

        <div className="cut bg-white p-6 sm:p-10">
          <fieldset>
            <legend className="text-lg font-bold">I need</legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {needs.map(([label, value]) => (
                <label key={value} className="choice">
                  <input
                    type="radio"
                    name="need"
                    value={value}
                    checked={need === value}
                    onChange={() => setNeed(value)}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label htmlFor="details" className="mt-8 block text-lg font-bold">
            Anything I should know
          </label>
          <textarea
            id="details"
            rows={5}
            maxLength={1000}
            className="field mt-3"
            placeholder="What it’s for, when you need it, links to anything that exists already"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              Send on WhatsApp
            </a>
            <a href={mailto} className="btn btn-line">
              Send by email
            </a>
          </div>
          <p className="mt-4 text-mute">Opens your own app with the message written. Nothing is stored here.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
