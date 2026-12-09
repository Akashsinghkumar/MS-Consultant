// A single testimonial — a decorative quote mark, the quote itself, and an
// avatar initial-circle (cycling through theme colors) instead of a photo.
// No real client photos exist for these, so an initials avatar is used
// rather than a stock/placeholder image that could look like a real photo.

function initials(name) {
  return name
    .split(" ")
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export default function TestimonialCard({ t, index = 0 }) {
  return (
    <div className="card testimonial-card">
      <svg className="quote-mark" viewBox="0 0 48 36" aria-hidden="true">
        <path
          d="M14.4 0C6.4 4.3 0 12.8 0 22c0 7.8 5.1 13.5 11.9 13.5 6.1 0 10.6-4.8 10.6-10.8 0-5.6-3.9-9.6-9-9.6-1 0-1.9.1-2.5.3C12.2 9.3 16.6 4.6 22.6 1.8L14.4 0zm25.5 0C31.9 4.3 25.5 12.8 25.5 22c0 7.8 5.1 13.5 11.9 13.5C43.5 35.5 48 30.7 48 24.7c0-5.6-3.9-9.6-9-9.6-1 0-1.9.1-2.5.3C37.7 9.3 42.1 4.6 48.1 1.8L39.9 0z"
          fill="currentColor"
        />
      </svg>
      <p className="quote">{t.quote}</p>
      <div className="quote-author">
        <div className="quote-avatar" data-variant={index % 4}>
          {initials(t.name)}
        </div>
        <div>
          <strong>{t.name}</strong>
          <span className="muted">
            {t.service} · {t.city}
          </span>
        </div>
      </div>
    </div>
  );
}
