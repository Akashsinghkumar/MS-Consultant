import { Link } from "react-router-dom";
import WhatsAppCTA from "../components/WhatsAppCTA";
import { PAYMENT_URL } from "../data/payment";
import {
  VERTICALS,
  PLAY_SCHOOL_HIGHLIGHTS,
  STUDY_MATERIAL_STREAMS,
  MARKETING_SERVICES,
  HR_SERVICE_STREAMS,
  BUSINESS_CONSULTING_SERVICES,
} from "../data/constants";

// Each card pulls a short "what's included" list from that vertical's own
// data, so this page never drifts out of sync with the vertical pages.
const serviceDetails = {
  "play-school": { items: PLAY_SCHOOL_HIGHLIGHTS.map((i) => i.name) },
  "study-material": { items: STUDY_MATERIAL_STREAMS.map((i) => i.name) },
  marketing: { items: MARKETING_SERVICES.map((i) => i.name) },
  "hr-services": { items: HR_SERVICE_STREAMS.map((i) => i.name) },
  "business-consulting": {
    items: BUSINESS_CONSULTING_SERVICES.map((i) => i.name),
  },
};

const franchiseInclusions = [
  "Play school franchise setup and guidance",
  "School branding and identity support",
  "Academic planning and curriculum guidance",
  "Study material and learning resources",
  "Admission and student management guidance",
  "Staff / faculty recruitment assistance",
  "Marketing and promotional guidance",
  "Business setup and operational support",
];

const testSeriesPackages = [
  { name: "Basic CBT / Test Series", price: "₹10,000" },
  { name: "Premium CBT / Test Series", price: "₹25,000" },
];

const testSeriesInclusions = [
  "Online test series setup",
  "Question bank management",
  "Mock tests and practice tests",
  "Student test access",
  "Test performance reports",
  "Result and ranking system",
  "Study material integration",
  "Technical support",
];

const facultyPackages = [
  "₹5,000",
  "₹10,000",
  "₹15,000",
  "₹20,000",
  "₹30,000",
  "₹50,000",
];

const facultyBenefits = [
  "Faculty registration and profile creation",
  "Sharing relevant teaching job openings and opportunities",
  "Matching faculty profiles with suitable institutions and vacancies",
  "Resume / CV review and profile improvement guidance",
  "Interview preparation and coordination support",
  "Career guidance and follow-up assistance",
  "Job security support for one academic session, subject to clearly documented eligibility, employer terms and the final written policy",
];

const marketingPackages = [
  { name: "Basic", duration: "1 month", price: "₹5,500" },
  { name: "Standard", duration: "3 months", price: "₹15,000" },
  { name: "Premium", duration: "6 months", price: "₹25,000" },
];

const marketingInclusions = [
  "Social media account management",
  "Social media post designing",
  "Creative and promotional content",
  "Facebook and Instagram marketing",
  "Business profile optimization",
  "Digital marketing strategy",
  "Website promotion",
  "Lead generation support",
  "Monthly performance reports",
];

const websitePackages = [
  { name: "WordPress Website Development", price: "₹5,000" },
  { name: "Shopify Website Development", price: "₹8,000" },
  { name: "Custom Website Development", price: "₹12,000" },
];

const websiteInclusions = [
  "Website design and development",
  "Responsive, mobile-friendly layout",
  "Home, About Us, Services and Contact pages",
  "WhatsApp integration",
  "Contact form integration",
  "Basic SEO setup",
];

function PaymentButton() {
  return (
    <a
      className="btn btn-primary"
      href={PAYMENT_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      Pay Now
    </a>
  );
}

function ServicePackages({ title, packages, inclusions, children }) {
  return (
    <section className="pricing-section">
      <div className="wrap pricing-section-panel">
        <div className="section-head">
          <h2>{title}</h2>
        </div>
        <div className="grid-3">
          {packages.map((plan) => (
            <div className="card plan-card" key={plan.name}>
              <h3>{plan.name}</h3>
              <div className="plan-price">
                {plan.price}
                <span>before GST</span>
              </div>
              <ul className="dash-list">
                {plan.duration && <li>Duration: {plan.duration}</li>}
                <li>GST: Extra</li>
                {inclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="plan-pay">
                <PaymentButton />
              </div>
            </div>
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Pricing() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Pricing</div>
          <h1>Straightforward pricing, built around what you actually need</h1>
          <p>
            Every engagement is a little different, so the exact price depends
            on your requirement. Message us on WhatsApp for a quote, or explore
            the play school franchise packages below.
          </p>
        </div>
      </section>

      <section className="pricing-section">
        <div className="wrap pricing-section-panel">
          <div className="section-head">
            <div className="kicker">Our services</div>
            <h2>Five ways we can help</h2>
          </div>
          <div className="grid-3">
            {VERTICALS.map((v) => (
              <div className="card pricing-card" key={v.key}>
                <h3>{v.label}</h3>
                <ul className="dash-list">
                  {serviceDetails[v.key].items.slice(0, 4).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="pricing-card-actions">
                  <Link to={v.path} className="btn btn-ghost">
                    Learn more →
                  </Link>
                  <WhatsAppCTA message={`Hi MS Consultant, I'd like a quote for ${v.label}.`}>
                    Get a quote
                  </WhatsAppCTA>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-section">
        <div className="wrap pricing-section-panel">
          <div className="section-head">
            <div className="kicker">Franchise pricing</div>
            <h2>Play School Franchise Packages</h2>
          </div>
          <div className="grid-2x2">
            {[
              {
                name: "Basic Franchise",
                capacity: "30 students",
                price: "₹60,000",
              },
              {
                name: "Standard Franchise",
                capacity: "60 students",
                price: "₹1,00,000+",
              },
            ].map((plan) => (
              <div className="card plan-card" key={plan.name}>
                <h3>{plan.name}</h3>
                <div className="plan-price">
                  {plan.price}
                  <span>before GST</span>
                </div>
                <ul className="dash-list">
                  <li>Student capacity: {plan.capacity}</li>
                  <li>GST: Extra</li>
                </ul>
                <ul className="dash-list">
                  {franchiseInclusions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="plan-pay">
                  <a
                    className="btn btn-primary"
                    href={PAYMENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Pay Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="pricing-section">
        <div className="wrap pricing-section-panel">
          <div className="section-head">
            <div className="kicker">CBT pricing</div>
            <h2>CBT / Test Series Packages</h2>
          </div>
          <div className="grid-2x2">
            {testSeriesPackages.map((plan) => (
              <div className="card plan-card" key={plan.name}>
                <h3>{plan.name}</h3>
                <div className="plan-price">
                  {plan.price}
                  <span>before GST</span>
                </div>
                <ul className="dash-list">
                  <li>GST: Extra</li>
                </ul>
                <ul className="dash-list">
                  {testSeriesInclusions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="plan-pay">
                  <a
                    className="btn btn-primary"
                    href={PAYMENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Pay Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-section">
        <div className="wrap pricing-section-panel">
          <div className="section-head">
            <div className="kicker">Faculty pricing</div>
            <h2>Faculty Services – For Individual Faculty Members</h2>
            <p className="muted">
              These packages are intended for teachers, lecturers, trainers and
              other teaching professionals seeking faculty registration, career
              support and access to suitable job opportunities. They are not
              institutional recruitment packages.
            </p>
          </div>
          <div className="grid-3">
            {facultyPackages.map((price, index) => (
              <div className="card plan-card" key={price}>
                <h3>Package {index + 1}</h3>
                <div className="plan-price">
                  {price}
                  <span>proposed fee</span>
                </div>
                <ul className="dash-list">
                  <li>GST: Extra</li>
                </ul>
                <ul className="dash-list">
                  {facultyBenefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
                <div className="plan-pay">
                  <a
                    className="btn btn-primary"
                    href={PAYMENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Pay Now
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="panel-card" style={{ marginTop: 20 }}>
            <h3>Faculty Registration</h3>
            <p className="muted">One-time registration fee ₹500</p>
            <Link
              to="/enquiry/faculty-registration"
              className="btn btn-primary"
            >
              Register as Faculty Member →
            </Link>
          </div>
        </div>
      </section>
      <ServicePackages
        title="Digital Marketing Packages"
        packages={marketingPackages}
        inclusions={marketingInclusions}
      >
        <p className="muted" style={{ marginTop: 20 }}>
          Confirm the number of posts, platforms, ad campaign management,
          advertising budget and third-party charges.
        </p>
      </ServicePackages>
      <ServicePackages
        title="Website Development"
        packages={websitePackages}
        inclusions={websiteInclusions}
      >
        <div className="panel-card" style={{ marginTop: 20 }}>
          <h3>Possible additional services / charges</h3>
          <ul className="dash-list">
            {[
              "Domain and hosting",
              "E-commerce functionality",
              "Payment gateway integration",
              "Admin dashboard",
              "Advanced SEO",
              "Website maintenance",
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </ServicePackages>
    </>
  );
}
