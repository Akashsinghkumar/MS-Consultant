import { Link } from "react-router-dom";
import { EMAIL, OFFICE_PHONE, OFFICES, COMPANY_NAME } from "../data/constants";
import logo from "../assets/ms-consultant-logo.png";

const quickLinksA = [
  { to: "/", label: "Home" },
  { to: "/play-school", label: "Play School" },
  { to: "/study-material", label: "Study Material" },
  { to: "/marketing", label: "Marketing" },
  { to: "/hr-services", label: "HR Services" },
  { to: "/business-consulting", label: "Business Consulting" },
];

const quickLinksB = [
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

function ChevronIcon() {
  return (
    <svg
      className="footer-chevron"
      viewBox="0 0 12 12"
      width="11"
      height="11"
      aria-hidden="true"
    >
      <path
        d="M4 2.5L7.5 6 4 9.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkList({ links }) {
  return (
    <ul className="footer-links">
      {links.map((l) => (
        <li key={l.to}>
          <Link to={l.to}>
            <ChevronIcon />
            <span>{l.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        {/* Column 1: Brand, Bio & Social Icons */}
        <div className="footer-col footer-brand-col">
          <img
            src={logo}
            alt={`${COMPANY_NAME} MS Consultant`}
            className="logo-img footer-logo"
          />
          <p className="footer-desc">
            A Ms Consultant company built around Play School franchise, study
            material &amp; test software, marketing, HR services, and business
            consulting.
          </p>
          <div className="footer-socials" aria-label="Social media">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/people/Maa-Saraswati-Faculty-Provider/100075961732388/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.63 13.76 6 15.09 6H16.78V3.14C16.49 3.1 15.49 3.01 14.33 3.01C11.9 3.01 10.24 4.49 10.24 7.21V9.6H7.48V12.8H10.24V21H13.5Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/ms_consultant_2019?avpt=MThneGI5cmhnemtheQ=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://youtube.com/@maasaraswati.consultant?si=74zbwWIgrgs84PqL"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <LinkList links={quickLinksA} />
        </div>

        {/* Column 3: More */}
        <div className="footer-col">
          <h4>More</h4>
          <LinkList links={quickLinksB} />
        </div>

        {/* Column 4: Contact Us */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <div className="footer-contact-list">
            <a
              href={`tel:${OFFICE_PHONE.replace(/\s+/g, "")}`}
              className="footer-contact-item"
            >
              <span className="footer-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M6.62 10.79C8.06 13.62 10.38 15.93 13.21 17.38L15.41 15.18C15.68 14.91 16.08 14.82 16.43 14.94C17.55 15.31 18.76 15.51 20 15.51C20.55 15.51 21 15.96 21 16.51V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
                </svg>
              </span>
              <strong>{OFFICE_PHONE}</strong>
            </a>
            <a href={`mailto:${EMAIL}`} className="footer-contact-item">
              <span className="footer-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" />
                </svg>
              </span>
              <span>{EMAIL}</span>
            </a>
          </div>
        </div>

        {/* Column 5: Our Offices */}
        <div className="footer-col">
          <h4>Our Offices</h4>
          <div className="footer-offices-list">
            {OFFICES.map((o) => (
              <div key={o.city} className="footer-office">
                <span className="footer-pin" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" />
                  </svg>
                </span>
                <div>
                  <p className="footer-office-name">{o.city}</p>
                  {o.mapLink ? (
                    <a
                      href={o.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-directions"
                    >
                      Get Directions →
                    </a>
                  ) : (
                    <span className="muted footer-directions-pending">
                      Map link coming soon
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-bottom">
        <div className="wrap copyright">
          <div className="copyright-left">
            <span>
              © {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
            </span>
            <span className="footer-pipe" aria-hidden="true">
              |
            </span>
            <span>
              Designed and developed by{" "}
              <a
                href="https://www.orbitodigitalmedia.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-credit-link"
              >
                Orbitodigital Media.
              </a>
            </span>
          </div>
          <div className="copyright-right">
            <Link to="/refund-policy#payments">Terms of Services</Link>
            <span className="footer-pipe" aria-hidden="true">
              |
            </span>
            <Link to="/refund-policy#compliance">Privacy Policy</Link>
            <span className="footer-pipe" aria-hidden="true">
              |
            </span>
            <Link to="/refund-policy">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
