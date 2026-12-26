import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { readServiceResponse } from "../data/readServiceResponse";

export default function FacultyPayment() {
  const [params] = useSearchParams();
  const reference = params.get("ref");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!reference) return;
    let active = true;
    let timeout;
    async function check() {
      try {
        const response = await fetch(`/api/faculty/status?ref=${encodeURIComponent(reference)}`);
        if (!response.ok) throw new Error("Payment status unavailable.");
        const data = await readServiceResponse(response);
        if (!active) return;
        setResult(data);
        setError("");
        if (data.status !== "paid") timeout = setTimeout(check, 5000);
      } catch {
        if (active) {
          setError("Payment status is temporarily unavailable. Please refresh this page.");
          timeout = setTimeout(check, 10000);
        }
      }
    }
    check();
    return () => { active = false; clearTimeout(timeout); };
  }, [reference]);

  return (
    <section>
      <div className="wrap enquiry-page-wrap">
        <div className="panel-card enquiry-form">
          <h2>Faculty Registration</h2>
          {!reference ? <p role="alert">Registration reference is missing.</p>
            : result?.status === "paid" ? (
              <div role="status">
                <p>Payment confirmed. Your registration is complete.</p>
                <p><strong>Registration ID: {result.registration_id}</strong></p>
                <p className="muted">Please keep this registration ID for your records.</p>
              </div>
            ) : <p role="status">{error || "Checking your payment status…"}</p>}
          <Link className="btn btn-ghost" to="/pricing">Back to Pricing</Link>
        </div>
      </div>
    </section>
  );
}
