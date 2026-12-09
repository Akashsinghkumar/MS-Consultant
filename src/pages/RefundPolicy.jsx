import { COMPANY_FULL_NAME, EMAIL } from "../data/constants";
import WhatsAppCTA from "../components/WhatsAppCTA";

const POLICY_SECTIONS = [
  { id: "payments", num: "01", title: "Payments" },
  { id: "nach", num: "02", title: "NACH / Auto-debit Mandates" },
  { id: "cancellations", num: "03", title: "Cancellations" },
  { id: "eligibility", num: "04", title: "Refund Eligibility" },
  { id: "timeline", num: "05", title: "Refund Timeline" },
  { id: "request", num: "06", title: "How to Request a Refund" },
  { id: "disputes", num: "07", title: "Refund Review & Disputes" },
  { id: "security", num: "08", title: "Payment Security & Data" },
  { id: "protection", num: "09", title: "Customer Data Protection" },
  { id: "verification", num: "10", title: "Secure Payment Verification" },
  { id: "retention", num: "11", title: "Data Retention & Deletion" },
  { id: "fraud", num: "12", title: "Fraud Prevention" },
  { id: "incident", num: "13", title: "Security Incident Management" },
  { id: "compliance", num: "14", title: "Privacy & Compliance" },
  { id: "grievance", num: "15", title: "Contact & Grievance Support" },
  { id: "updates", num: "16", title: "Policy Updates" },
];

function SectionHeading({ num, title }) {
  return (
    <h2>
      <span className="policy-num">{num}</span>
      <span>{title}</span>
    </h2>
  );
}

export default function RefundPolicy() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Legal</div>

          <h1>
            Refund &amp; Cancellation <em>Policy</em>
          </h1>

          <div className="policy-badge">Effective Date: 8 December 2026</div>

          <p className="muted">
            At {COMPANY_FULL_NAME}, we aim to provide clear information about
            our services, pricing, payments, cancellations, and refunds. This
            Refund &amp; Cancellation Policy explains the terms applicable to
            payments made for our services.
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="policy-section">
        <div className="wrap">
          {/* Quick Navigation */}
          <nav className="policy-toc" aria-label="Policy sections">
            <h2>Quick Navigation</h2>
            <ul className="policy-toc-grid">
              {POLICY_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`}>
                    <span>{sec.num}</span>
                    {sec.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Main Policy Document */}
          <div className="policy-doc">
            {/* 1. Payments */}
            <article id="payments" className="policy-block">
              <SectionHeading num="01" title="Payments" />

              <p>
                Payments for {COMPANY_FULL_NAME} services may be collected
                through available payment methods such as UPI, debit/credit
                cards, net banking, or other payment methods made available
                through our payment provider.
              </p>

              <p>Payments may apply to services including:</p>

              <ul>
                <li>Play School Franchise Services</li>
                <li>Study Material &amp; Test Software</li>
                <li>Marketing Services</li>
                <li>HR Services</li>
                <li>Business Consulting</li>
                <li>Other services specifically agreed with the client</li>
              </ul>

              <p>
                The applicable service fee, payment schedule, and scope of work
                will be communicated to the client before or at the time of
                payment.
              </p>

              <div className="policy-callout">
                <strong>Important:</strong> A payment made through the website
                does not automatically guarantee approval, admission, franchise
                allocation, employment, placement, or any specific business
                outcome. Service delivery will be subject to the applicable
                service terms and requirements.
              </div>
            </article>

            {/* 2. NACH / Auto-debit */}
            <article id="nach" className="policy-block">
              <SectionHeading num="02" title="NACH / Auto-debit Mandates" />

              <p>
                {COMPANY_FULL_NAME} does not currently require NACH or automatic
                debit mandates unless specifically agreed with the client for an
                applicable recurring service.
              </p>

              <p>
                If an automatic payment mandate is introduced or agreed for a
                recurring service, the client will be informed of:
              </p>

              <ul>
                <li>The purpose of the recurring payment</li>
                <li>The applicable amount or payment schedule</li>
                <li>The expected debit date or frequency</li>
                <li>The process for cancelling or modifying the mandate</li>
              </ul>

              <p>
                Any applicable mandate will be subject to the terms and
                conditions of the relevant payment provider or banking
                institution.
              </p>
            </article>

            {/* 3. Cancellations */}
            <article id="cancellations" className="policy-block">
              <SectionHeading num="03" title="Cancellations" />

              <p>
                A client may request cancellation of a service by contacting{" "}
                {COMPANY_FULL_NAME} through WhatsApp or email.
              </p>

              <p>
                Cancellation requests should be submitted before the service has
                commenced whenever possible.
              </p>

              <p>
                Once a service has commenced, cancellation and refund
                eligibility will depend on:
              </p>

              <ul>
                <li>The type of service</li>
                <li>The stage of service delivery</li>
                <li>Work already completed</li>
                <li>Any third-party costs already incurred</li>
                <li>The specific terms agreed with the client</li>
              </ul>

              <p>
                Where a separate service agreement or quotation contains
                specific cancellation terms, those terms will take precedence
                for that particular service, subject to applicable law.
              </p>
            </article>

            {/* 4. Refund Eligibility */}
            <article id="eligibility" className="policy-block">
              <SectionHeading num="04" title="Refund Eligibility" />

              <p>
                Refunds will be considered based on the nature and stage of the
                service.
              </p>

              <div className="policy-split">
                <div className="policy-box is-refundable">
                  <h3>Generally Refundable</h3>
                  <p>A payment may be eligible for a refund when:</p>
                  <ul>
                    <li>The service has not yet commenced.</li>
                    <li>
                      The refund request has been approved by{" "}
                      {COMPANY_FULL_NAME}.
                    </li>
                    <li>
                      {COMPANY_FULL_NAME} is unable to provide the agreed
                      service for reasons attributable to the company.
                    </li>
                  </ul>
                </div>

                <div className="policy-box is-nonrefundable">
                  <h3>Generally Non-Refundable</h3>
                  <p>Payments may not be refundable where:</p>
                  <ul>
                    <li>The service has already been substantially delivered.</li>
                    <li>
                      Work, consultation, research, recruitment, marketing,
                      development, or other agreed activities have already been
                      performed.
                    </li>
                    <li>
                      The client has provided incorrect, incomplete, or delayed
                      information that affects service delivery.
                    </li>
                    <li>
                      Third-party costs have already been incurred on behalf of
                      the client.
                    </li>
                    <li>
                      The payment relates to a service or fee that was expressly
                      identified as non-refundable before payment.
                    </li>
                    <li>
                      The client cancels after the agreed service commencement
                      date, subject to the applicable service agreement.
                    </li>
                  </ul>
                </div>
              </div>

              <p>
                For customized or ongoing services such as Marketing, HR
                Services, Study Material &amp; Test Software, and Business
                Consulting, refunds will be evaluated based on the amount of
                work already completed.
              </p>

              <p>
                Payment of a service fee does not guarantee a particular
                business, recruitment, marketing, franchise, or financial
                result. Refunds will not be provided solely because the expected
                business outcome was not achieved, where {COMPANY_FULL_NAME} has
                delivered the agreed scope of services.
              </p>

              <p>
                Nothing in this policy shall restrict any mandatory refund
                rights available to customers under applicable law.
              </p>
            </article>

            {/* 5. Refund Timeline */}
            <article id="timeline" className="policy-block">
              <SectionHeading num="05" title="Refund Timeline" />

              <div className="policy-callout">
                Once a refund has been approved, {COMPANY_FULL_NAME} will
                generally process the refund within{" "}
                <strong>7–10 business days</strong> to the original payment
                method used for the transaction.
              </div>

              <p style={{ marginTop: 14 }}>
                The actual time taken for the amount to appear in the client's
                account may vary depending on the bank, card issuer, UPI
                provider, payment gateway, or other financial institution.
              </p>
            </article>

            {/* 6. Request Refund */}
            <article id="request" className="policy-block">
              <SectionHeading
                num="06"
                title="How to Request a Refund or Cancellation"
              />

              <p>
                To request a cancellation or refund, please contact us through
                WhatsApp or email and include the following details:
              </p>

              <ul>
                <li>Your full name</li>
                <li>Service booked</li>
                <li>Date of payment</li>
                <li>Payment/reference/transaction ID</li>
                <li>Reason for cancellation or refund request</li>
                <li>Registered phone number or email address</li>
              </ul>

              <p>
                Refund requests will be reviewed and the client will be informed
                of the decision.
              </p>

              <div className="policy-actions">
                <WhatsAppCTA message="Hi, I'd like to request a cancellation/refund.">
                  Message us on WhatsApp
                </WhatsAppCTA>

                <a className="btn btn-ghost" href={`mailto:${EMAIL}`}>
                  Email {EMAIL}
                </a>
              </div>
            </article>

            {/* 7. Refund Review & Disputes */}
            <article id="disputes" className="policy-block">
              <SectionHeading num="07" title="Refund Review & Disputes" />

              <p>
                All refund and cancellation requests will be reviewed by the{" "}
                {COMPANY_FULL_NAME} management/support team based on the
                applicable service terms, payment details, and work completed.
              </p>

              <p>
                If you have a concern regarding a payment, cancellation, or
                refund decision, please contact us first so that we can review
                and resolve the matter.
              </p>

              <div className="policy-contact-box">
                <strong>{COMPANY_FULL_NAME}</strong>
                <span>WhatsApp: +91 70042 37947</span>
                <span>
                  Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </span>
              </div>
            </article>

            {/* 8. Payment Security */}
            <article id="security" className="policy-block">
              <SectionHeading
                num="08"
                title="Payment Security & Financial Data Protection"
              />

              <p>
                {COMPANY_FULL_NAME} is committed to protecting customers'
                personal, financial, and transaction-related information. Online
                payments are processed through authorized third-party payment
                gateway providers using secure and encrypted payment channels.
              </p>

              <p>
                {COMPANY_FULL_NAME} does not collect or store sensitive
                financial credentials, including:
              </p>

              <ul>
                <li>Complete credit or debit card numbers</li>
                <li>Card Verification Value (CVV)</li>
                <li>ATM PINs</li>
                <li>UPI PINs</li>
                <li>Internet banking passwords</li>
                <li>Payment authentication OTPs</li>
              </ul>

              <p>
                Sensitive payment credentials are handled directly by the
                respective payment gateway or banking institution in accordance
                with applicable security and regulatory requirements.
              </p>

              <p>
                {COMPANY_FULL_NAME} may retain necessary transaction
                information, such as transaction IDs, payment amounts, payment
                dates, payment status, service details, and refund references,
                for legitimate business, accounting, verification, and
                regulatory purposes.
              </p>
            </article>

            {/* 9. Customer Data Protection */}
            <article id="protection" className="policy-block">
              <SectionHeading
                num="09"
                title="Customer Data Protection & Database Security"
              />

              <p>
                {COMPANY_FULL_NAME} is committed to maintaining the
                confidentiality, integrity, and security of customer information
                collected through its website, registration forms, payment
                systems, and service-related communications.
              </p>

              <p>
                {COMPANY_FULL_NAME}'s data security requirements include
                appropriate technical and organizational safeguards, such as:
              </p>

              <ul>
                <li>
                  SSL/TLS encryption to protect information transmitted between
                  customers and the website.
                </li>
                <li>
                  Secure database storage and encryption of sensitive customer
                  information.
                </li>
                <li>
                  Restricted database access through authorized authentication
                  mechanisms.
                </li>
                <li>
                  Secure password hashing for applicable user and administrative
                  accounts.
                </li>
                <li>
                  Role-based access control to prevent unauthorized access to
                  customer information.
                </li>
                <li>
                  Secure server configurations and protection against
                  unauthorized database access.
                </li>
                <li>Regular security updates and vulnerability assessments.</li>
                <li>Secure database backups and recovery procedures.</li>
                <li>Monitoring and logging of administrative activities.</li>
                <li>
                  Protection against unauthorized access, modification,
                  disclosure, misuse, or loss of customer data.
                </li>
                <li>
                  Secure management of API credentials and payment gateway
                  authentication keys.
                </li>
              </ul>

              <p>
                Customer information shall be accessible only to authorized
                personnel who require access for legitimate business, service
                delivery, payment verification, or refund processing purposes.
              </p>

              <p>
                {COMPANY_FULL_NAME} shall take reasonable measures to prevent
                unauthorized access to its databases, servers, and customer
                records.
              </p>
            </article>

            {/* 10. Secure Payment Verification */}
            <article id="verification" className="policy-block">
              <SectionHeading
                num="10"
                title="Secure Payment Verification & Refund Processing"
              />

              <p>
                To protect customers against fraudulent or unauthorized
                transactions, payment and refund requests may be subject to
                verification before processing.
              </p>

              <p>Verification may include:</p>

              <ul>
                <li>Registered customer name</li>
                <li>Registered email address or mobile number</li>
                <li>Original payment transaction ID</li>
                <li>Payment amount and transaction date</li>
                <li>Service booking information</li>
                <li>Payment gateway transaction status</li>
                <li>Applicable refund eligibility</li>
              </ul>

              <p>
                Payment confirmations and refund requests shall be validated
                through authorized payment provider records and appropriate
                server-side verification mechanisms. Approved refunds will
                normally be processed through the original payment gateway and
                credited to the original payment method. Access to refund
                processing functions shall be restricted to authorized
                personnel.
              </p>

              <div className="policy-callout">
                <strong>Security Notice:</strong> {COMPANY_FULL_NAME} will never
                request a customer's UPI PIN, ATM PIN, CVV, internet banking
                password, or payment authentication OTP to initiate or complete
                a refund.
              </div>
            </article>

            {/* 11. Data Retention */}
            <article id="retention" className="policy-block">
              <SectionHeading
                num="11"
                title="Data Retention, Confidentiality & Deletion"
              />

              <p>
                {COMPANY_FULL_NAME} retains customer and transaction-related
                information only for as long as reasonably necessary to fulfill
                legitimate business and legal requirements, including:
              </p>

              <ul>
                <li>Service delivery and customer support</li>
                <li>Payment verification and refund processing</li>
                <li>Accounting and financial record maintenance</li>
                <li>Fraud prevention and investigation</li>
                <li>Dispute resolution</li>
                <li>
                  Compliance with applicable legal and regulatory requirements
                </li>
              </ul>

              <p>
                {COMPANY_FULL_NAME} does not sell customer personal or financial
                information to third parties. Customer information may be shared
                with authorized payment gateway providers, banking institutions,
                authorized service providers, or regulatory authorities where
                necessary for service delivery, payment processing, fraud
                prevention, or legal compliance.
              </p>

              <p>
                Such disclosures shall be limited to information reasonably
                necessary for the applicable purpose. Customer information shall
                be securely deleted or anonymized when it is no longer required,
                subject to applicable legal, financial, and regulatory retention
                obligations.
              </p>
            </article>

            {/* 12. Fraud Prevention */}
            <article id="fraud" className="policy-block">
              <SectionHeading
                num="12"
                title="Fraud Prevention & Unauthorized Transactions"
              />

              <p>
                {COMPANY_FULL_NAME} reserves the right to review, temporarily
                suspend, or investigate transactions where suspicious,
                fraudulent, duplicate, or unauthorized payment activity is
                identified.
              </p>

              <p>
                Appropriate verification procedures may be applied to prevent:
              </p>

              <ul>
                <li>Unauthorized payment transactions</li>
                <li>Fraudulent refund requests</li>
                <li>Duplicate payment or refund processing</li>
                <li>Unauthorized access to customer accounts</li>
                <li>Misuse of customer information</li>
                <li>Unauthorized modification of payment records</li>
              </ul>

              <p>
                Customers who identify an unauthorized transaction or suspect
                misuse of their personal or financial information should
                immediately contact {COMPANY_FULL_NAME} and their respective
                banking institution or payment provider. Any additional
                verification or investigation shall be conducted in accordance
                with applicable laws and payment provider requirements.
              </p>
            </article>

            {/* 13. Data Security Incident Management */}
            <article id="incident" className="policy-block">
              <SectionHeading
                num="13"
                title="Data Security Incident Management"
              />

              <p>
                In the event of a suspected or confirmed data security incident,{" "}
                {COMPANY_FULL_NAME} shall take reasonable steps to:
              </p>

              <ul>
                <li>Identify and investigate the security incident.</li>
                <li>Restrict unauthorized access to affected systems.</li>
                <li>
                  Protect customer information from further unauthorized
                  disclosure.
                </li>
                <li>Restore affected systems and services where necessary.</li>
                <li>Implement appropriate corrective and preventive measures.</li>
                <li>
                  Notify affected customers and relevant authorities where
                  required under applicable law.
                </li>
              </ul>

              <p>
                Although {COMPANY_FULL_NAME} is committed to protecting customer
                information, no electronic storage system or internet-based
                transmission method can guarantee absolute security.
              </p>
            </article>

            {/* 14. Privacy & Regulatory Compliance */}
            <article id="compliance" className="policy-block">
              <SectionHeading
                num="14"
                title="Privacy & Regulatory Compliance"
              />

              <p>
                {COMPANY_FULL_NAME} shall handle customer information in
                accordance with applicable Indian data protection, privacy,
                consumer protection, and financial transaction requirements,
                including applicable provisions of the Digital Personal Data
                Protection Act, 2023, and related rules as they come into
                effect.
              </p>

              <p>
                Payment processing shall also be subject to applicable
                requirements of the Reserve Bank of India and the relevant
                authorized payment gateway or banking institution.
              </p>

              <p>
                Customers may contact {COMPANY_FULL_NAME} regarding their
                personal information, data correction, deletion requests,
                privacy concerns, or payment-related security issues, subject to
                applicable legal requirements.
              </p>
            </article>

            {/* 15. Contact & Grievance Support */}
            <article id="grievance" className="policy-block">
              <SectionHeading num="15" title="Contact & Grievance Support" />

              <p>
                For any concerns regarding payments, cancellations, refunds,
                unauthorized transactions, customer data protection, or database
                security, please contact:
              </p>

              <div className="policy-contact-box">
                <strong>{COMPANY_FULL_NAME}</strong>
                <span>WhatsApp: +91 70042 37947</span>
                <span>
                  Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </span>
              </div>

              <p>
                {COMPANY_FULL_NAME} will review customer concerns and take
                appropriate action in accordance with applicable service terms,
                privacy requirements, and legal obligations.
              </p>
            </article>

            {/* 16. Policy Updates */}
            <article id="updates" className="policy-block">
              <SectionHeading num="16" title="Policy Updates" />

              <p>
                {COMPANY_FULL_NAME} reserves the right to update or modify this
                Refund &amp; Cancellation Policy when necessary. The updated
                policy will be published on this page with the revised effective
                date.
              </p>

              <p>
                The version applicable to a particular payment will generally be
                the version in effect when the payment was made, unless
                otherwise required by law or specifically agreed with the
                client.
              </p>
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
