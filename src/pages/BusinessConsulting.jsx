import { Link } from "react-router-dom";
import WhatsAppCTA from "../components/WhatsAppCTA";
import {
  BUSINESS_CONSULTING_SERVICES,
  BUSINESS_CONSULTING_STEPS,
  COMPANY_NAME,
  PARTNER_FRANCHISES,
} from "../data/constants";

export default function BusinessConsulting() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Business Consulting</div>
          <h1>
            From zero to <em>profitable</em>
          </h1>
          <p>
            {COMPANY_NAME} works with startups and existing companies to build
            a clear plan, fix what's leaking, and grow towards real profit —
            whatever stage you're at today.
          </p>
          <WhatsAppCTA message="Hi, I'd like to talk about business consulting for my business.">
            Talk to us on WhatsApp
          </WhatsAppCTA>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="panel-card enquiry-cta">
            <h2>Business Consulting Enquiry</h2>
            <p className="muted">Fill out a short form about your business — our team will get in touch to understand your situation.</p>
            <Link
              to="/enquiry/business-consulting"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Open Requirement Form →
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">What we help with</div>
            <h2>Everything a business needs to become profitable</h2>
          </div>
          <div className="grid-3">
            {BUSINESS_CONSULTING_SERVICES.map((s) => (
              <div className="card" key={s.name}>
                <h3>{s.name}</h3>
                <p className="muted">{s.desc}</p>
                <ul className="dash-list">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <WhatsAppCTA
                  variant="ghost"
                  message={`Hi, I'm interested in business consulting — ${s.name}.`}
                >
                  Enquire on WhatsApp
                </WhatsAppCTA>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">How we work</div>
            <h2>A simple, practical process</h2>
          </div>
          <div className="grid-3">
            {BUSINESS_CONSULTING_STEPS.map((s) => (
              <div className="step" key={s.n}>
                <div className="step-num">{s.n}</div>
                <h3>{s.title}</h3>
                <p className="muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Who it's for</div>
            <h2>Whether you're starting out or stuck</h2>
          </div>
          <div className="grid-3">
            <div className="card">
              <h3>Startups & new founders</h3>
              <p className="muted">
                Have an idea or an early business and want a clear path to
                first customers and first profit — not guesswork.
              </p>
            </div>
            <div className="card">
              <h3>Existing companies</h3>
              <p className="muted">
                Running but not earning what it should — sales, costs or
                processes need fixing before growth makes sense.
              </p>
            </div>
            <div className="card">
              <h3>Institutes & franchise owners</h3>
              <p className="muted">
                Running a coaching institute, school or franchise branch and
                want it to be sustainably profitable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner franchises */}
      <section>
        <div className="wrap">
          <div className="franchise-band">
            <div className="section-head">
              <span className="franchise-badge">★ Pan India Franchise Services</span>
              <h2>
                Franchises of India's <em>top education brands</em>
              </h2>
              <p className="muted">
                Want to start with a proven brand? We help you get a franchise
                of well-known names, pan India.
              </p>
            </div>

            <div className="two-col">
              {PARTNER_FRANCHISES.map((g) => (
                <div className="card franchise-card" key={g.group}>
                  <h3>{g.group}</h3>
                  <p className="muted">{g.desc}</p>
                  <div className="franchise-chips">
                    {g.brands.map((b) => (
                      <span className="franchise-chip" key={b}>
                        {b}
                      </span>
                    ))}
                    <span className="franchise-chip franchise-chip-more">
                      + many more
                    </span>
                  </div>
                  <WhatsAppCTA
                    variant="ghost"
                    message={`Hi, I'm interested in a franchise — ${g.group}. Please share details.`}
                  >
                    Enquire on WhatsApp
                  </WhatsAppCTA>
                </div>
              ))}
            </div>

            <div className="franchise-help">
              <h3>Not sure which franchise suits you?</h3>
              <p className="muted">
                Tell us your city and budget, and we'll suggest the best
                options.
              </p>
              <WhatsAppCTA message="Hi, I want to know about franchise options (PW, Vedantu, Aakash, Motion, Resonance, Kidzee etc.) in my city.">
                Talk to us on WhatsApp
              </WhatsAppCTA>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap panel-card">
          <h2>Also available in-house</h2>
          <p className="muted">
            As your plan moves into action, you can bring in our other teams —{" "}
            <Link to="/hr-services">HR Services</Link> for hiring and{" "}
            <Link to="/marketing">Marketing</Link> for online and offline
            growth — without starting from scratch with new vendors.
          </p>
          <WhatsAppCTA message="Hi, I'd like to discuss my business and how you can help.">
            Message us on WhatsApp
          </WhatsAppCTA>
        </div>
      </section>
    </>
  );
}