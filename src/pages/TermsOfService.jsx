import { COMPANY_FULL_NAME, EMAIL, OFFICE_PHONE } from "../data/constants";

const TERMS_SECTIONS = [
  { id: "acceptance", num: "01", title: "Acceptance of Terms" },
  { id: "services", num: "02", title: "Scope of Services" },
  { id: "obligations", num: "03", title: "Client Responsibilities" },
  { id: "fees", num: "04", title: "Pricing & Payments" },
  { id: "outcomes", num: "05", title: "No Guaranteed Outcomes" },
  { id: "ip", num: "06", title: "Intellectual Property" },
  { id: "third-party", num: "07", title: "Third-Party Services" },
  { id: "liability", num: "08", title: "Limitation of Liability" },
  { id: "termination", num: "09", title: "Termination & Suspension" },
  { id: "governing-law", num: "10", title: "Governing Law & Contact" },
];

function SectionHeading({ num, title }) {
  return (
    <h2>
      <span className="policy-num">{num}</span>
      <span>{title}</span>
    </h2>
  );
}

export default function TermsOfService() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Legal</div>

          <h1>
            Terms of <em>Service</em>
          </h1>

          <div className="policy-badge">Effective Date: 8 December 2026</div>

          <p className="muted">
            These Terms of Service govern your access to the {COMPANY_FULL_NAME}{" "}
            website and the consulting, franchise, educational, marketing, and
            HR services provided by {COMPANY_FULL_NAME}.
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="policy-section">
        <div className="wrap">
          {/* Quick Navigation */}
          <nav className="policy-toc" aria-label="Terms of service sections">
            <h2>Quick Navigation</h2>
            <ul className="policy-toc-grid">
              {TERMS_SECTIONS.map((sec) => (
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
            <article id="acceptance" className="policy-block">
              <SectionHeading num="01" title="Acceptance of Terms" />
              <p>
                By accessing this website, submitting an enquiry, or engaging{" "}
                {COMPANY_FULL_NAME} for any service, you agree to be bound by
                these Terms of Service and our Refund &amp; Cancellation Policy
                and Privacy Policy.
              </p>
            </article>

            {/* 02 */}
            <article id="services" className="policy-block">
              <SectionHeading num="02" title="Scope of Services" />
              <p>
                {COMPANY_FULL_NAME} provides professional services across five
                core verticals:
              </p>
              <ul>
                <li>Play School Franchise &amp; Setup Support</li>
                <li>Study Material &amp; Online Test Software</li>
                <li>Digital &amp; Offline Marketing Services</li>
                <li>HR Recruitment &amp; Staffing Services</li>
                <li>Business &amp; Education Consulting</li>
              </ul>
              <p>
                Specific deliverables, timelines, and pricing for any engagement
                are governed by the proposal, quotation, or written agreement
                shared with the client.
              </p>
            </article>

            {/* 03 */}
            <article id="obligations" className="policy-block">
              <SectionHeading num="03" title="Client Responsibilities" />
              <p>To ensure timely service delivery, clients agree to:</p>
              <ul>
                <li>
                  Provide accurate, complete, and timely information and
                  documents required for the service
                </li>
                <li>
                  Use our study materials, software, and consulting deliverables
                  only for lawful and authorized purposes
                </li>
                <li>
                  Refrain from misusing website forms, payment links, or brand
                  assets
                </li>
              </ul>
            </article>

            {/* 04 */}
            <article id="fees" className="policy-block">
              <SectionHeading num="04" title="Pricing & Payments" />
              <p>
                Service fees are communicated prior to engagement or listed on
                the Pricing page. Payments may be made via UPI, cards, net
                banking, or other supported payment methods. All cancellations
                and refunds are governed by our Refund &amp; Cancellation
                Policy.
              </p>
            </article>

            {/* 05 */}
            <article id="outcomes" className="policy-block">
              <SectionHeading num="05" title="No Guaranteed Outcomes" />
              <div className="policy-callout">
                <strong>Important:</strong> Submitting an enquiry or making a
                payment does not automatically guarantee franchise approval,
                student admissions, job placement, candidate selection, or
                specific revenue/business results. Outcomes depend on
                eligibility, market conditions, and client execution.
              </div>
            </article>

            {/* 06 */}
            <article id="ip" className="policy-block">
              <SectionHeading num="06" title="Intellectual Property" />
              <p>
                All logos, branding, curriculum designs, study material, test
                software, website copy, and graphics belong to{" "}
                {COMPANY_FULL_NAME} or its licensors. They may not be copied,
                resold, or redistributed without prior written permission.
              </p>
            </article>

            {/* 07 */}
            <article id="third-party" className="policy-block">
              <SectionHeading num="07" title="Third-Party Services" />
              <p>
                Our website integrates third-party tools such as payment
                gateways (Razorpay), WhatsApp, and Google Maps. Your use of
                those services is also subject to their respective terms and
                privacy policies.
              </p>
            </article>

            {/* 08 */}
            <article id="liability" className="policy-block">
              <SectionHeading num="08" title="Limitation of Liability" />
              <p>
                To the maximum extent permitted by applicable law,{" "}
                {COMPANY_FULL_NAME} shall not be liable for indirect,
                incidental, or consequential damages arising from your use of
                the website or services. Total liability for any claim shall not
                exceed the fee actually paid for the specific service in
                question.
              </p>
            </article>

            {/* 09 */}
            <article id="termination" className="policy-block">
              <SectionHeading num="09" title="Termination & Suspension" />
              <p>
                We reserve the right to suspend or refuse service if a client
                provides false information, violates these terms, or engages in
                fraudulent or abusive activity.
              </p>
            </article>

            {/* 10 */}
            <article id="governing-law" className="policy-block">
              <SectionHeading num="10" title="Governing Law & Contact" />
              <p>
                These Terms of Service are governed by the laws of India. Any
                disputes shall be subject to the jurisdiction of the courts in
                Jharkhand, India. For questions regarding these terms, contact:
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
