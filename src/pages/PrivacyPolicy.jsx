import { COMPANY_FULL_NAME, EMAIL, OFFICE_PHONE } from "../data/constants";

const PRIVACY_SECTIONS = [
  { id: "collection", num: "01", title: "Information We Collect" },
  { id: "usage", num: "02", title: "How We Use Information" },
  { id: "payments", num: "03", title: "Payment & Financial Data" },
  { id: "security", num: "04", title: "Data Security & Safeguards" },
  { id: "sharing", num: "05", title: "Information Sharing" },
  { id: "retention", num: "06", title: "Data Retention & Deletion" },
  { id: "cookies", num: "07", title: "Cookies & Technical Logs" },
  { id: "rights", num: "08", title: "Your Privacy Rights" },
  { id: "compliance", num: "09", title: "Regulatory Compliance" },
  { id: "contact", num: "10", title: "Privacy & Grievance Contact" },
];

function SectionHeading({ num, title }) {
  return (
    <h2>
      <span className="policy-num">{num}</span>
      <span>{title}</span>
    </h2>
  );
}

export default function PrivacyPolicy() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Legal</div>

          <h1>
            Privacy <em>Policy</em>
          </h1>

          <div className="policy-badge">Effective Date: 8 December 2026</div>

          <p className="muted">
            {COMPANY_FULL_NAME} respects your privacy and is committed to
            protecting the personal, business, and transaction information you
            share with us when using our website or booking our services.
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="policy-section">
        <div className="wrap">
          {/* Quick Navigation */}
          <nav className="policy-toc" aria-label="Privacy policy sections">
            <h2>Quick Navigation</h2>
            <ul className="policy-toc-grid">
              {PRIVACY_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`}>
                    <span>{sec.num}</span>
                    {sec.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="policy-doc">
            {/* 01 */}
            <article id="collection" className="policy-block">
              <SectionHeading num="01" title="Information We Collect" />
              <p>
                We collect information that you voluntarily provide through our
                enquiry forms, WhatsApp communications, phone calls, email, or
                service registrations. This may include:
              </p>
              <ul>
                <li>Full name, phone number, and email address</li>
                <li>City, state, and business or institution name</li>
                <li>
                  Service-specific details (such as play school space details,
                  hiring requirements, marketing goals, or consulting needs)
                </li>
                <li>
                  Payment transaction references, payment dates, and service
                  booking records
                </li>
              </ul>
            </article>

            {/* 02 */}
            <article id="usage" className="policy-block">
              <SectionHeading num="02" title="How We Use Information" />
              <p>
                {COMPANY_FULL_NAME} uses collected information strictly for
                legitimate business and service-delivery purposes, including:
              </p>
              <ul>
                <li>Responding to enquiries and providing consultations</li>
                <li>
                  Delivering Play School Franchise, Study Material &amp; Test
                  Software, Marketing, HR, and Business Consulting services
                </li>
                <li>
                  Verifying payments, issuing receipts, and processing refunds
                </li>
                <li>
                  Preventing fraud, resolving disputes, and complying with
                  applicable legal obligations
                </li>
              </ul>
            </article>

            {/* 03 */}
            <article id="payments" className="policy-block">
              <SectionHeading num="03" title="Payment & Financial Data" />
              <p>
                Online payments are processed through authorized third-party
                payment gateway providers over encrypted channels.
              </p>
              <div className="policy-callout">
                <strong>Security Notice:</strong> {COMPANY_FULL_NAME} never
                collects or stores your complete card numbers, CVV, ATM PIN,
                UPI PIN, internet banking passwords, or payment authentication
                OTPs.
              </div>
            </article>

            {/* 04 */}
            <article id="security" className="policy-block">
              <SectionHeading num="04" title="Data Security & Safeguards" />
              <p>
                We apply appropriate technical and organizational safeguards to
                protect customer records against unauthorized access, alteration,
                or disclosure:
              </p>
              <ul>
                <li>SSL/TLS encryption for data transmitted on our website</li>
                <li>Restricted, role-based access to customer information</li>
                <li>
                  Secure server configurations, backups, and periodic security
                  updates
                </li>
                <li>
                  Protected management of API credentials and payment gateway
                  keys
                </li>
              </ul>
            </article>

            {/* 05 */}
            <article id="sharing" className="policy-block">
              <SectionHeading num="05" title="Information Sharing" />
              <p>
                {COMPANY_FULL_NAME} does not sell or rent your personal
                information to third parties. Information may only be shared on
                a need-to-know basis with:
              </p>
              <ul>
                <li>
                  Authorized payment gateways and banking partners for
                  transaction processing and refund verification
                </li>
                <li>
                  Trusted service partners directly involved in fulfilling your
                  requested service
                </li>
                <li>
                  Government or regulatory authorities when required by
                  applicable law
                </li>
              </ul>
            </article>

            {/* 06 */}
            <article id="retention" className="policy-block">
              <SectionHeading num="06" title="Data Retention & Deletion" />
              <p>
                We retain personal and transaction data only for as long as
                necessary to deliver services, maintain accounting and tax
                records, resolve disputes, and meet legal requirements. Once no
                longer needed, records are securely deleted or anonymized.
              </p>
            </article>

            {/* 07 */}
            <article id="cookies" className="policy-block">
              <SectionHeading num="07" title="Cookies & Technical Logs" />
              <p>
                Our website may use essential browser storage or standard server
                logs (such as page routes and browser metadata) to keep the site
                fast, reliable, and secure. You can control cookies through your
                browser settings.
              </p>
            </article>

            {/* 08 */}
            <article id="rights" className="policy-block">
              <SectionHeading num="08" title="Your Privacy Rights" />
              <p>
                Subject to applicable law, you may contact us to request access
                to, correction of, or deletion of your personal information held
                by {COMPANY_FULL_NAME}.
              </p>
            </article>

            {/* 09 */}
            <article id="compliance" className="policy-block">
              <SectionHeading num="09" title="Regulatory Compliance" />
              <p>
                {COMPANY_FULL_NAME} handles customer information in accordance
                with applicable Indian data protection and privacy laws,
                including relevant provisions of the Digital Personal Data
                Protection Act, 2023, and Reserve Bank of India payment
                guidelines where applicable.
              </p>
            </article>

            {/* 10 */}
            <article id="contact" className="policy-block">
              <SectionHeading num="10" title="Privacy & Grievance Contact" />
              <p>
                For questions, data correction/deletion requests, or privacy
                concerns, please contact:
              </p>
              <div className="policy-contact-box">
                <strong>{COMPANY_FULL_NAME}</strong>
                <span>Phone: {OFFICE_PHONE}</span>
                <span>WhatsApp: +91 70042 37947</span>
                <span>
                  Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </span>
              </div>
            </article>

            <div className="policy-footer-meta">
              <strong>Last Updated:</strong> 8 December 2026
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
