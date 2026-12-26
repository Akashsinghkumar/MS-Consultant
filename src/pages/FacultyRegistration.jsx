import { useState } from "react";
import { Link } from "react-router-dom";
import { validateFacultyField } from "../data/facultyValidation";
import { readServiceResponse } from "../data/readServiceResponse";

const groups = [
  {
    title: "Personal details",
    fields: [
      ["fullName", "Full name", "text", true],
      ["mobile", "Mobile number", "tel", true],
      ["whatsapp", "WhatsApp number (if different)", "tel", false],
      ["email", "Email address", "email", true],
      ["city", "Current city / address", "text", true],
      ["dob", "Date of birth (optional)", "date", false],
    ],
  },
  {
    title: "Academic & professional details",
    fields: [
      ["qualification", "Highest qualification", "text", true],
      ["college", "College / University", "text", false],
      ["subjects", "Teaching subject(s) / specialization", "text", true],
      ["experience", "Total teaching experience", "text", false],
      ["institutions", "Previous institution(s)", "text", false],
      ["classes", "Classes / levels taught", "text", false],
      ["languages", "Languages known", "text", false],
    ],
  },
  {
    title: "Job preferences",
    fields: [
      ["role", "Preferred job role", "text", true],
      ["locations", "Preferred location(s)", "text", true],
    ],
  },
];

const consentText = "I confirm that the information and documents provided by me are true and accurate to the best of my knowledge. I authorize MS Consultant to use my profile details for faculty opportunity matching and to contact me regarding relevant job openings. I understand that registration does not by itself guarantee selection or employment. Any job-security commitment, if offered, will be governed by a separate written policy shared with me.";

export default function FacultyRegistration() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  function checkField(event) {
    const { name, value } = event.target;
    setFieldErrors((current) => ({ ...current, [name]: validateFacultyField(name, value) }));
  }

  async function submit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const errors = {};
    groups.flatMap((group) => group.fields).forEach(([name]) => {
      const message = validateFacultyField(name, data.get(name));
      if (message) errors[name] = message;
    });
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      form.elements.namedItem(Object.keys(errors)[0])?.focus();
      return;
    }
    if (!data.get("consent")) {
      form.elements.namedItem("consent")?.focus();
      setError("Please confirm the consent statement.");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/faculty/register", {
        method: "POST",
        body: data,
      });
      const result = await readServiceResponse(response);
      if (!response.ok || !result.paymentUrl) throw new Error(result.error || "Registration could not be submitted.");
      window.location.assign(result.paymentUrl);
    } catch (err) {
      setStatus("error");
      setError(err.message || "Could not start payment. Please try again or contact MS Consultant.");
    }
  }

  return (
    <section>
      <div className="wrap enquiry-page-wrap">
        <Link to="/pricing" className="muted enquiry-back-link">← Back to Pricing</Link>
        <div className="panel-card enquiry-form">
          <h2>Faculty Registration</h2>
          <p className="muted">One-time registration fee ₹500</p>
          {(
            <form className="contact-form" onSubmit={submit} noValidate>
              {groups.map((group) => (
                <fieldset key={group.title} className="registration-group">
                  <legend>{group.title}</legend>
                  {group.fields.map(([name, label, type, required]) => (
                    <div className="form-field" key={name}>
                      <label htmlFor={name}>{label}{required && <span className="req">*</span>}</label>
                      <input
                        id={name} name={name} type={type} required={required}
                        maxLength={name === "fullName" ? 100 : type === "tel" ? 20 : type === "email" ? 254 : 200}
                        autoComplete={({ fullName: "name", mobile: "tel", whatsapp: "off", email: "email", city: "address-level2", dob: "bday" })[name] || "off"}
                        aria-invalid={Boolean(fieldErrors[name])}
                        aria-describedby={fieldErrors[name] ? `${name}-error` : undefined}
                        onBlur={checkField}
                        onChange={(event) => {
                          if (fieldErrors[name]) checkField(event);
                        }}
                      />
                      {fieldErrors[name] && <span className="field-error" id={`${name}-error`}>{fieldErrors[name]}</span>}
                    </div>
                  ))}
                  {group.title === "Job preferences" && (
                    <div className="form-field">
                      <label htmlFor="relocation">Willing to relocate?</label>
                      <select id="relocation" name="relocation" defaultValue="">
                        <option value="">Select</option>
                        <option>Yes</option><option>No</option><option>Depends</option>
                      </select>
                    </div>
                  )}
                </fieldset>
              ))}
              <fieldset className="registration-group">
                <legend>Documents / profile checklist</legend>
                <div className="form-field">
                  <label htmlFor="resume">Updated CV / Resume</label>
                  <input id="resume" name="resume" type="file" accept=".pdf,.doc,.docx" />
                </div>
              </fieldset>
              <label className="radio-option">
                <input type="checkbox" name="consent" value={consentText} required />
                <span>{consentText}</span>
              </label>
              <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Opening Razorpay…" : "Submit and pay ₹500"}
              </button>
              {error && <p className="form-error" role="alert">{error}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
