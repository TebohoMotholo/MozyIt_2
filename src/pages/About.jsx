import ContactBand from '../ContactBand.jsx';
import Illustration from '../Illustration.jsx';

export default function About() {
  return (
    <>
      <div className="wrap about-head">
        <h1>Technology should be for everyone</h1>
        <p>
          Mozy IT is a community-driven technology company in Phuthaditjhaba. We give households, schools and businesses
          in under-resourced areas professional IT help that they can afford.
        </p>
      </div>

      <section className="founder">
        <div className="wrap founder-row">
          <img src="/images/teboho.webp" alt="Teboho Motholo" width="720" height="720" />
          <div>
            <h2>Teboho Motholo</h2>
            <p className="role">Founder and lead specialist</p>
            <p>
              Teboho’s first IT work was helping teachers with basic computer support. With hands-on experience and a
              passion for seeing his community grow, he turned that into Mozy IT.
            </p>
            <ul>
              <li>BSc in Information Technology, North-West University</li>
              <li>Microsoft 365 Certified: Fundamentals</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap story reverse">
        <Illustration />
        <div>
          <h2>What we are here to do</h2>
          <p>
            A working computer, a good CV or an email address can open the door to a job, a qualification or a new
            business. Our mission is to put those things within reach through IT services that are accessible, affordable
            and done properly.
          </p>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
