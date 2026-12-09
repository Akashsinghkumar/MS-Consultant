import { COMPANY_FULL_NAME, EMAIL } from "../data/constants";
import WhatsAppCTA from "../components/WhatsAppCTA";

export default function RefundPolicy() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Legal</div>

          <h1>Refund & Cancellation Policy</h1>

          <p className="muted">
            <strong>Effective Date:</strong> 8 December 2026
          </p>

          <p className="muted">
            At {COMPANY_FULL_NAME}, we aim to provide clear information about
            our services, pricing, payments, cancellations, and refunds. This
            Refund & Cancellation Policy explains the terms applicable to
            payments made for our services.
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section>
        <div
          className="wrap panel-card"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          {/* 1. Payments */}
          <div>
            <h2 style={{ marginBottom: 8 }}>1. Payments</h2>

            <p className="muted">
              Payments for {COMPANY_FULL_NAME} services may be collected through
              available payment methods such as UPI, debit/credit cards, net
              banking, or other payment methods made available through our
              payment provider.
            </p>

            <p className="muted">Payments may apply to services including:</p>

            <ul className="muted">
              <li>Play School Franchise Services</li>
              <li>Study Material & Test Software</li>
              <li>Marketing Services</li>
              <li>HR Services</li>
              <li>Business Consulting</li>
              <li>Other services specifically agreed with the client</li>
            </ul>

            <p className="muted">
              The applicable service fee, payment schedule, and scope of work
              will be communicated to the client before or at the time of
              payment.
            </p>

            <p className="muted">
              <strong>Important:</strong> A payment made through the website
              does not automatically guarantee approval, admission, franchise
              allocation, employment, placement, or any specific business
              outcome. Service delivery will be subject to the applicable
              service terms and requirements.
            </p>
          </div>

          {/* 2. NACH / Auto-debit */}
          <div>
            <h2 style={{ marginBottom: 8 }}>2. NACH / Auto-debit Mandates</h2>

            <p className="muted">
              {COMPANY_FULL_NAME} does not currently require NACH or automatic
              debit mandates unless specifically agreed with the client for an
              applicable recurring service.
            </p>

            <p className="muted">
              If an automatic payment mandate is introduced or agreed for a
              recurring service, the client will be informed of:
            </p>

            <ul className="muted">
              <li>The purpose of the recurring payment</li>
              <li>The applicable amount or payment schedule</li>
              <li>The expected debit date or frequency</li>
              <li>The process for cancelling or modifying the mandate</li>
            </ul>

            <p className="muted">
              Any applicable mandate will be subject to the terms and conditions
              of the relevant payment provider or banking institution.
            </p>
          </div>

          {/* 3. Cancellations */}
          <div>
            <h2 style={{ marginBottom: 8 }}>3. Cancellations</h2>

            <p className="muted">
              A client may request cancellation of a service by contacting{" "}
              {COMPANY_FULL_NAME} through WhatsApp or email.
            </p>

            <p className="muted">
              Cancellation requests should be submitted before the service has
              commenced whenever possible.
            </p>

            <p className="muted">
              Once a service has commenced, cancellation and refund eligibility
              will depend on:
            </p>

            <ul className="muted">
              <li>The type of service</li>
              <li>The stage of service delivery</li>
              <li>Work already completed</li>
              <li>Any third-party costs already incurred</li>
              <li>The specific terms agreed with the client</li>
            </ul>

            <p className="muted">
              Where a separate service agreement or quotation contains specific
              cancellation terms, those terms will take precedence for that
              particular service, subject to applicable law.
            </p>
          </div>

          {/* 4. Refund Eligibility */}
          <div>
            <h2 style={{ marginBottom: 8 }}>4. Refund Eligibility</h2>

            <p className="muted">
              Refunds will be considered based on the nature and stage of the
              service.
            </p>

            <h3 style={{ marginTop: 18, marginBottom: 8 }}>
              Generally Refundable
            </h3>

            <p className="muted">
              A payment may be eligible for a refund when:
            </p>

            <ul className="muted">
              <li>The service has not yet commenced.</li>
              <li>
                The refund request has been approved by {COMPANY_FULL_NAME}.
              </li>
              <li>
                {COMPANY_FULL_NAME} is unable to provide the agreed service for
                reasons attributable to the company.
              </li>
            </ul>

            <h3 style={{ marginTop: 18, marginBottom: 8 }}>
              Generally Non-Refundable
            </h3>

            <p className="muted">Payments may not be refundable where:</p>

            <ul className="muted">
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
                Third-party costs have already been incurred on behalf of the
                client.
              </li>
              <li>
                The payment relates to a service or fee that was expressly
                identified as non-refundable before payment.
              </li>
              <li>
                The client cancels after the agreed service commencement date,
                subject to the applicable service agreement.
              </li>
            </ul>

            <p className="muted">
              For customized or ongoing services such as Marketing, HR Services,
              Study Material & Test Software, and Business Consulting, refunds
              will be evaluated based on the amount of work already completed.
            </p>

            <p className="muted">
              Payment of a service fee does not guarantee a particular business,
              recruitment, marketing, franchise, or financial result. Refunds
              will not be provided solely because the expected business outcome
              was not achieved, where {COMPANY_FULL_NAME} has delivered the
              agreed scope of services.
            </p>

            <p className="muted">
              Nothing in this policy shall restrict any mandatory refund rights
              available to customers under applicable law.
            </p>
          </div>

          {/* 5. Refund Timeline */}
          <div>
            <h2 style={{ marginBottom: 8 }}>5. Refund Timeline</h2>

            <p className="muted">
              Once a refund has been approved, {COMPANY_FULL_NAME} will
              generally process the refund within{" "}
              <strong>7–10 business days</strong>.
            </p>

            <p className="muted">
              The refund will normally be made to the original payment method
              used for the transaction.
            </p>

            <p className="muted">
              The actual time taken for the amount to appear in the client's
              account may vary depending on the bank, card issuer, UPI provider,
              payment gateway, or other financial institution.
            </p>
          </div>

          {/* 6. Request Refund */}
          <div>
            <h2 style={{ marginBottom: 8 }}>
              6. How to Request a Refund or Cancellation
            </h2>

            <p className="muted">
              To request a cancellation or refund, please contact us through
              WhatsApp or email.
            </p>

            <p className="muted">Please include:</p>

            <ul className="muted">
              <li>Your full name</li>
              <li>Service booked</li>
              <li>Date of payment</li>
              <li>Payment/reference/transaction ID</li>
              <li>Reason for cancellation or refund request</li>
              <li>Registered phone number or email address</li>
            </ul>

            <p className="muted">
              Refund requests will be reviewed and the client will be informed
              of the decision.
            </p>

            <div
              style={{
                display: "flex",
                gap: 12,
                marginTop: 14,
                flexWrap: "wrap",
              }}
            >
              <WhatsAppCTA message="Hi, I'd like to request a cancellation/refund.">
                Message us on WhatsApp
              </WhatsAppCTA>

              <a className="btn btn-ghost" href={`mailto:${EMAIL}`}>
                Email {EMAIL}
              </a>
            </div>
          </div>

          {/* 7. Refund Review & Disputes */}
          <div>
            <h2 style={{ marginBottom: 8 }}>7. Refund Review & Disputes</h2>

            <p className="muted">
              All refund and cancellation requests will be reviewed by the{" "}
              {COMPANY_FULL_NAME} management/support team based on the
              applicable service terms, payment details, and work completed.
            </p>

            <p className="muted">
              If you have a concern regarding a payment, cancellation, or refund
              decision, please contact us first so that we can review and
              resolve the matter.
            </p>

            <p className="muted">
              <strong>Contact:</strong>
            </p>

            <p className="muted">
              {COMPANY_FULL_NAME}
              <br />
              WhatsApp: +91 70042 37947
              <br />
              Email: {EMAIL}
            </p>
          </div>

          {/* 8. Payment Security */}
          <div>
            <h2 style={{ marginBottom: 8 }}>
              8. Payment Security & Financial Data Protection
            </h2>

            <p className="muted">
              {COMPANY_FULL_NAME} is committed to protecting customers'
              personal, financial, and transaction-related information.
            </p>

            <p className="muted">
              Online payments are processed through authorized third-party
              payment gateway providers using secure and encrypted payment
              channels.
            </p>

            <p className="muted">
              {COMPANY_FULL_NAME} does not collect or store sensitive financial
              credentials, including:
            </p>

            <ul className="muted">
              <li>Complete credit or debit card numbers</li>
              <li>Card Verification Value (CVV)</li>
              <li>ATM PINs</li>
              <li>UPI PINs</li>
              <li>Internet banking passwords</li>
              <li>Payment authentication OTPs</li>
            </ul>

            <p className="muted">
              Sensitive payment credentials are handled directly by the
              respective payment gateway or banking institution in accordance
              with applicable security and regulatory requirements.
            </p>

            <p className="muted">
              {COMPANY_FULL_NAME} may retain necessary transaction information,
              such as transaction IDs, payment amounts, payment dates, payment
              status, service details, and refund references, for legitimate
              business, accounting, verification, and regulatory purposes.
            </p>
          </div>

          {/* 9. Customer Data Protection */}
          <div>
            <h2 style={{ marginBottom: 8 }}>
              9. Customer Data Protection & Database Security
            </h2>

            <p className="muted">
              {COMPANY_FULL_NAME} is committed to maintaining the
              confidentiality, integrity, and security of customer information
              collected through its website, registration forms, payment
              systems, and service-related communications.
            </p>

            <p className="muted">
              {COMPANY_FULL_NAME}'s data security requirements include
              appropriate technical and organizational safeguards, such as:
            </p>

            <ul className="muted">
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
                Secure server configurations and protection against unauthorized
                database access.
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

            <p className="muted">
              Customer information shall be accessible only to authorized
              personnel who require access for legitimate business, service
              delivery, payment verification, or refund processing purposes.
            </p>

            <p className="muted">
              {COMPANY_FULL_NAME} shall take reasonable measures to prevent
              unauthorized access to its databases, servers, and customer
              records.
            </p>
          </div>

          {/* 10. Secure Payment Verification */}
          <div>
            <h2 style={{ marginBottom: 8 }}>
              10. Secure Payment Verification & Refund Processing
            </h2>

            <p className="muted">
              To protect customers against fraudulent or unauthorized
              transactions, payment and refund requests may be subject to
              verification before processing.
            </p>

            <p className="muted">Verification may include:</p>

            <ul className="muted">
              <li>Registered customer name</li>
              <li>Registered email address or mobile number</li>
              <li>Original payment transaction ID</li>
              <li>Payment amount and transaction date</li>
              <li>Service booking information</li>
              <li>Payment gateway transaction status</li>
              <li>Applicable refund eligibility</li>
            </ul>

            <p className="muted">
              Payment confirmations and refund requests shall be validated
              through authorized payment provider records and appropriate
              server-side verification mechanisms.
            </p>

            <p className="muted">
              Approved refunds will normally be processed through the original
              payment gateway and credited to the original payment method.
            </p>

            <p className="muted">
              Access to refund processing functions shall be restricted to
              authorized personnel.
            </p>

            <p className="muted">
              {COMPANY_FULL_NAME} will never request a customer's UPI PIN, ATM
              PIN, CVV, internet banking password, or payment authentication OTP
              to initiate or complete a refund.
            </p>
          </div>

          {/* 11. Data Retention */}
          <div>
            <h2 style={{ marginBottom: 8 }}>
              11. Data Retention, Confidentiality & Deletion
            </h2>

            <p className="muted">
              {COMPANY_FULL_NAME} retains customer and transaction-related
              information only for as long as reasonably necessary to fulfill
              legitimate business and legal requirements, including:
            </p>

            <ul className="muted">
              <li>Service delivery and customer support</li>
              <li>Payment verification and refund processing</li>
              <li>Accounting and financial record maintenance</li>
              <li>Fraud prevention and investigation</li>
              <li>Dispute resolution</li>
              <li>
                Compliance with applicable legal and regulatory requirements
              </li>
            </ul>

            <p className="muted">
              {COMPANY_FULL_NAME} does not sell customer personal or financial
              information to third parties.
            </p>

            <p className="muted">
              Customer information may be shared with authorized payment gateway
              providers, banking institutions, authorized service providers, or
              regulatory authorities where necessary for service delivery,
              payment processing, fraud prevention, or legal compliance.
            </p>

            <p className="muted">
              Such disclosures shall be limited to information reasonably
              necessary for the applicable purpose.
            </p>

            <p className="muted">
              Customer information shall be securely deleted or anonymized when
              it is no longer required, subject to applicable legal, financial,
              and regulatory retention obligations.
            </p>
          </div>

          {/* 12. Fraud Prevention */}
          <div>
            <h2 style={{ marginBottom: 8 }}>
              12. Fraud Prevention & Unauthorized Transactions
            </h2>

            <p className="muted">
              {COMPANY_FULL_NAME} reserves the right to review, temporarily
              suspend, or investigate transactions where suspicious, fraudulent,
              duplicate, or unauthorized payment activity is identified.
            </p>

            <p className="muted">
              Appropriate verification procedures may be applied to prevent:
            </p>

            <ul className="muted">
              <li>Unauthorized payment transactions</li>
              <li>Fraudulent refund requests</li>
              <li>Duplicate payment or refund processing</li>
              <li>Unauthorized access to customer accounts</li>
              <li>Misuse of customer information</li>
              <li>Unauthorized modification of payment records</li>
            </ul>

            <p className="muted">
              Customers who identify an unauthorized transaction or suspect
              misuse of their personal or financial information should
              immediately contact {COMPANY_FULL_NAME} and their respective
              banking institution or payment provider.
            </p>

            <p className="muted">
              Any additional verification or investigation shall be conducted in
              accordance with applicable laws and payment provider requirements.
            </p>
          </div>

          {/* 13. Data Security Incident Management */}
          <div>
            <h2 style={{ marginBottom: 8 }}>
              13. Data Security Incident Management
            </h2>

            <p className="muted">
              In the event of a suspected or confirmed data security incident,
              {COMPANY_FULL_NAME} shall take reasonable steps to:
            </p>

            <ul className="muted">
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

            <p className="muted">
              Although {COMPANY_FULL_NAME} is committed to protecting customer
              information, no electronic storage system or internet-based
              transmission method can guarantee absolute security.
            </p>
          </div>

          {/* 14. Privacy & Regulatory Compliance */}
          <div>
            <h2 style={{ marginBottom: 8 }}>
              14. Privacy & Regulatory Compliance
            </h2>

            <p className="muted">
              {COMPANY_FULL_NAME} shall handle customer information in
              accordance with applicable Indian data protection, privacy,
              consumer protection, and financial transaction requirements,
              including applicable provisions of the Digital Personal Data
              Protection Act, 2023, and related rules as they come into effect.
            </p>

            <p className="muted">
              Payment processing shall also be subject to applicable
              requirements of the Reserve Bank of India and the relevant
              authorized payment gateway or banking institution.
            </p>

            <p className="muted">
              Customers may contact {COMPANY_FULL_NAME} regarding their personal
              information, data correction, deletion requests, privacy concerns,
              or payment-related security issues, subject to applicable legal
              requirements.
            </p>
          </div>

          {/* 15. Contact & Grievance Support */}
          <div>
            <h2 style={{ marginBottom: 8 }}>15. Contact & Grievance Support</h2>

            <p className="muted">
              For any concerns regarding payments, cancellations, refunds,
              unauthorized transactions, customer data protection, or database
              security, please contact:
            </p>

            <p className="muted">
              <strong>{COMPANY_FULL_NAME}</strong>
              <br />
              <strong>WhatsApp:</strong> +91 70042 37947
              <br />
              <strong>Email:</strong> {EMAIL}
            </p>

            <p className="muted">
              {COMPANY_FULL_NAME} will review customer concerns and take
              appropriate action in accordance with applicable service terms,
              privacy requirements, and legal obligations.
            </p>
          </div>

          {/* 16. Policy Updates */}
          <div>
            <h2 style={{ marginBottom: 8 }}>16. Policy Updates</h2>

            <p className="muted">
              {COMPANY_FULL_NAME} reserves the right to update or modify this
              Refund & Cancellation Policy when necessary. The updated policy
              will be published on this page with the revised effective date.
            </p>

            <p className="muted">
              The version applicable to a particular payment will generally be
              the version in effect when the payment was made, unless otherwise
              required by law or specifically agreed with the client.
            </p>
          </div>

          {/* Last Updated */}
          <div
            style={{
              borderTop: "1px solid rgba(0,0,0,0.08)",
              paddingTop: 18,
            }}
          >
            <p className="muted" style={{ fontSize: ".85rem" }}>
              <strong>Last Updated:</strong> 8 December 2026
            </p>
            <p className="muted" style={{ fontSize: ".85rem" }}>
              {COMPANY_FULL_NAME} reserves the right to update or modify this
              Refund & Cancellation Policy when necessary. The updated policy
              will be published on this page with the revised effective date.
              The version applicable to a particular payment will generally be
              the version in effect when the payment was made, unless otherwise
              required by law or specifically agreed with the client.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
