import { useEffect, useRef, useState } from 'react';
import { business, businessServices, communityServices, whatsappLink } from '../content.js';

const validate = ({ name, email, phone, message }) => {
  const errors = {};
  if (!name) errors.name = 'Enter your name';
  if (!email && !phone) errors.email = 'Enter an email address or a phone number so that we can reply';
  else if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Enter an email address like name@example.com';
  if (phone && phone.replace(/\D/g, '').length < 9) errors.phone = 'Enter a full phone number, like 061 234 5678';
  if (!message) errors.message = 'Tell us what you need help with';
  return errors;
};

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, name: id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-error` : undefined })}
      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [errors, setErrors] = useState({});
  const [failedMessage, setFailedMessage] = useState('');
  const sentHeading = useRef(null);

  useEffect(() => {
    if (status === 'sent') sentHeading.current?.focus();
  }, [status]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    const found = validate(data);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      form.elements[firstError].focus();
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(business.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: `Website message: ${data.topic}` }),
      });
      if (!res.ok) throw new Error(`Form service answered ${res.status}`);
      setStatus('sent');
    } catch {
      setFailedMessage(data.message);
      setStatus('failed');
    }
  };

  return (
    <div className="wrap contact">
      <div className="contact-info">
        <h1>Contact us</h1>
        <p>WhatsApp is the easiest way to reach us. You can send a photo of the problem too.</p>
        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="button">WhatsApp us</a>
        <dl>
          <div><dt>Phone and WhatsApp</dt><dd><a href={`tel:${business.phoneIntl}`}>{business.phone}</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${business.email}`}>{business.email}</a></dd></div>
          <div><dt>Where we are</dt><dd><a href={business.mapUrl} target="_blank" rel="noreferrer">{business.address}</a></dd></div>
          <div><dt>Facebook</dt><dd><a href={business.facebook} target="_blank" rel="noreferrer">Mozy IT on Facebook</a></dd></div>
        </dl>
      </div>

      {status === 'sent' ? (
        <div className="form sent">
          <h2 ref={sentHeading} tabIndex={-1}>Message sent</h2>
          <p>Thank you. We’ll reply using the details you gave us.</p>
          <button type="button" className="button" onClick={() => setStatus('idle')}>Send another message</button>
        </div>
      ) : (
        <form className="form" noValidate onSubmit={onSubmit}>
          <h2>Send a message</h2>
          <Field id="name" label="Your name" error={errors.name}>
            {(p) => <input {...p} type="text" autoComplete="name" />}
          </Field>
          <div className="pair">
            <Field id="email" label="Email address" error={errors.email}>
              {(p) => <input {...p} type="email" autoComplete="email" />}
            </Field>
            <Field id="phone" label="Phone number" error={errors.phone}>
              {(p) => <input {...p} type="tel" autoComplete="tel" />}
            </Field>
          </div>
          <Field id="topic" label="What is it about?">
            {(p) => (
              <select {...p} defaultValue="Something else">
                <optgroup label="Businesses and schools">
                  {businessServices.map((s) => <option key={s.id}>{s.title}</option>)}
                </optgroup>
                <optgroup label="You and your family">
                  {communityServices.map((s) => <option key={s.id}>{s.title}</option>)}
                </optgroup>
                <option>Something else</option>
              </select>
            )}
          </Field>
          <Field id="message" label="Message" error={errors.message}>
            {(p) => <textarea {...p} rows={5} />}
          </Field>
          <input type="text" name="_gotcha" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {status === 'failed' && (
            <p className="error" role="alert">
              Your message was not sent. Check your connection and try again, or{' '}
              <a href={whatsappLink(`Hi Mozy IT. ${failedMessage}`)} target="_blank" rel="noreferrer">send it on WhatsApp</a>.
            </p>
          )}
          <button type="submit" className="button" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      )}
    </div>
  );
}
