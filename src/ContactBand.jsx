import { business, whatsappLink } from './content.js';

export default function ContactBand({ title = 'Tell us what you need help with' }) {
  return (
    <section className="band">
      <div className="wrap band-row">
        <h2>{title}</h2>
        <div>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="button">WhatsApp us</a>
          <p>
            Or call <a href={`tel:${business.phoneIntl}`}>{business.phone}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
