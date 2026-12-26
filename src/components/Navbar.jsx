import { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import WhatsAppCTA from "./WhatsAppCTA";
import logo from "../assets/ms-consultant-logo.png";
import { COMPANY_NAME, VERTICALS } from "../data/constants";

// Desktop nav order: Home, About, a "Services" dropdown (all five
// verticals), Pricing, Contact.
const afterServicesLinks = [
  { to: "/pricing", label: "Pricing" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const servicesRef = useRef(null);
  const headerRef = useRef(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
      }
    }
    function onPointer(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 1181px)");
    function onResize() {
      if (desktop.matches) {
        setOpen(false);
        setMobileServicesOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onResize);
    };
  }, []);

  // Close the Services dropdown on outside click (mouse) — keyboard users
  // get it via onBlur on the wrapper, handled inline below.
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [servicesOpen]);

  const servicesActive = VERTICALS.some((v) => location.pathname === v.path);

  return (
    <header ref={headerRef} className={`site-header${scrolled ? " scrolled" : ""}`}>
      <nav className="wrap navbar">
        <NavLink to="/" className="brand">
          <img src={logo} alt="Guruzan MS Consultant" className="logo-img" />
        </NavLink>

        <div className="navlinks">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            About
          </NavLink>

          <div
            className="nav-dropdown"
            ref={servicesRef}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                setServicesOpen(false);
            }}
          >
            <button
              type="button"
              className={`nav-dropdown-trigger${servicesActive ? " active" : ""}`}
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((o) => !o)}
            >
              Services
              <svg viewBox="0 0 12 8" width="10" height="7" aria-hidden="true">
                <path
                  d="M1 1l5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {servicesOpen && (
              <div className="nav-dropdown-menu">
                {VERTICALS.map((v) => (
                  <NavLink
                    key={v.path}
                    to={v.path}
                    className={({ isActive }) => (isActive ? "active" : "")}
                    onClick={() => setServicesOpen(false)}
                  >
                    {v.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {afterServicesLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="navbar-actions">
          <WhatsAppCTA message={`Hi ${COMPANY_NAME}, I'd like to know more.`}>
            Get Consult
          </WhatsAppCTA>
          <button
            className={`hamburger${open ? " is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {open && (
        <div className="mobile-menu" id="mobile-navigation" aria-label="Mobile navigation">
          <div className="wrap">
            {[{ to: "/", label: "Home" }, { to: "/about", label: "About" }].map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {l.label}
              </NavLink>
            ))}
            <button
              className="mobile-services-trigger"
              type="button"
              aria-expanded={mobileServicesOpen}
              aria-controls="mobile-services"
              onClick={() => setMobileServicesOpen((value) => !value)}
            >
              Services <span aria-hidden="true">{mobileServicesOpen ? "−" : "+"}</span>
            </button>
            {mobileServicesOpen && (
              <div className="mobile-services" id="mobile-services">
                {VERTICALS.map((v) => (
                  <div className="mobile-service-item" key={v.path}>
                    <NavLink to={v.path} onClick={() => setOpen(false)}
                      className={({ isActive }) => isActive ? "active" : ""}>
                      {v.label}
                    </NavLink>
                    <div className="mobile-service-actions">
                      <NavLink to={v.path} onClick={() => setOpen(false)}>Learn more →</NavLink>
                      <WhatsAppCTA message={`Hi ${COMPANY_NAME}, I'd like a quote for ${v.label}.`}>
                        Get a quote
                      </WhatsAppCTA>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {afterServicesLinks.map((l) => (
              <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}
                className={({ isActive }) => isActive ? "active" : ""}>
                {l.label}
              </NavLink>
            ))}
            <WhatsAppCTA message={`Hi ${COMPANY_NAME}, I'd like to know more.`}>
              Get Consult
            </WhatsAppCTA>
          </div>
        </div>
      )}
    </header>
  );
}
