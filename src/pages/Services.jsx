import { Link } from 'react-router-dom';
import Ridge from '../Ridge.jsx';
import ContactBand from '../ContactBand.jsx';
import { businessServices, communityServices, whatsappLink } from '../content.js';

function ServicePage({ tone, shape, title, intro, services, other }) {
  return (
    <div className={tone}>
      <div className="page-head">
        <div className="wrap">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </div>
      <Ridge shape={shape} className="flip" />

      <div className="wrap services">
        <nav className="jump" aria-label="Services on this page">
          {services.map((s) => <Link key={s.id} to={`#${s.id}`}>{s.title}</Link>)}
        </nav>
        <div>
          {services.map((s) => (
            <section key={s.id} id={s.id} className="service">
              <h2>{s.title}</h2>
              <div>
                <p>{s.text}</p>
                <ul>{s.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <a
                  href={whatsappLink(`Hi Mozy IT, I’d like to ask about ${s.topic}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  Ask about {s.topic} on WhatsApp
                </a>
              </div>
            </section>
          ))}
          <p className="other">{other}</p>
        </div>
      </div>
      <ContactBand title="Not sure which one you need? Just ask" />
    </div>
  );
}

export const BusinessServices = () => (
  <ServicePage
    tone="blue"
    shape="left"
    title="IT services for businesses and schools"
    intro="From one broken laptop to a full network. We work with small shops, offices, schools and NGOs."
    services={businessServices}
    other={<>Need a CV, typing or computer lessons? <Link to="/community">See community services</Link></>}
  />
);

export const CommunityServices = () => (
  <ServicePage
    tone="gold"
    shape="right"
    title="Help with CVs, applications and computers"
    intro="For job seekers, students and anyone who wants to get more comfortable with technology."
    services={communityServices}
    other={<>Need repairs, Wi-Fi or a website? <Link to="/services">See business services</Link></>}
  />
);
