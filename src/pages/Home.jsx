import { Link } from 'react-router-dom';
import Ridge from '../Ridge.jsx';
import ContactBand from '../ContactBand.jsx';
import Illustration from '../Illustration.jsx';
import { businessServices, communityServices, whatsappLink } from '../content.js';

function Door({ tone, shape, title, to, services, more }) {
  return (
    <section className={`door ${tone}`}>
      <Ridge shape={shape} className="rise" />
      <div className="door-body">
        <h2>{title}</h2>
        <ul>
          {services.map((s) => (
            <li key={s.id}><Link to={`${to}#${s.id}`}>{s.title}</Link></li>
          ))}
        </ul>
        <Link to={to} className="button">{more}</Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <div className="hero wrap">
        <h1>From CVs to&nbsp;CCTV</h1>
        <div className="hero-side">
          <p>
            Mozy IT looks after computers, networks, websites and AI tools for businesses and schools, and helps people in
            Phuthaditjhaba with CVs, applications, computer skills and AI.
          </p>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="button">WhatsApp us</a>
        </div>
      </div>

      <div className="doors">
        <Door
          tone="blue"
          shape="left"
          title="For businesses and schools"
          to="/services"
          services={businessServices}
          more="See business services"
        />
        <Door
          tone="gold"
          shape="right"
          title="For you and your family"
          to="/community"
          services={communityServices}
          more="See community services"
        />
      </div>

      <section className="wrap story">
        <Illustration />
        <div>
          <h2>It started with helping teachers use their computers</h2>
          <p>
            Teboho Motholo began by giving teachers basic computer support. That grew into Mozy IT, a local company that
            makes technology affordable and easier to use for people in the Free State.
          </p>
          <Link to="/about" className="text-link">More about Mozy IT</Link>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
