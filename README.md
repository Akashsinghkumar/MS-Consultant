# MSC — edtech company site

One React website, one WhatsApp number, five verticals:

- **Play School Franchise** — curriculum, teacher training, admissions & marketing support
- **Study Material & Test Software** — IIT-JEE, NEET, Board, Foundation, Higher Studies, Olympiad/NDA
- **Marketing** — Graphics Design, Photography, Videography, Video Editing, Ads Management, Web/App Development (online & offline)
- **HR Services** — faculty & staff placements, pan-India
- **Business Consulting** — taking startups and existing companies from zero to profitable

Faculty registration uses Razorpay and Google Sheets. See [Faculty setup](server/FACULTY_SETUP.md) for configuration and deployment.

## Setup

```bash
npm install
npm run dev
```

Build with `npm run build` and run the Node server with `npm start` for faculty registration. The registration API requires the Node server.

## Pages

| Route                  | Purpose                                                        |
| ---------------------- | -------------------------------------------------------------- |
| `/`                    | Home — intro to all 5 verticals                                |
| `/play-school`         | Play School franchise details                                  |
| `/study-material`      | Study material & test software streams                         |
| `/marketing`           | Marketing services                                             |
| `/hr-services`         | Faculty & staff placements                                     |
| `/business-consulting` | Business consulting — startups & companies, zero to profitable |
| `/how-it-works`        | Process for each of the 5 verticals                            |
| `/about`               | Company story + core team                                      |
| `/testimonials`        | Client quotes (**placeholder — replace with real ones**)       |
| `/faq`                 | Common questions                                               |
| `/contact`             | Phone, email, both office addresses + maps, WhatsApp           |

## Things to edit before you launch

1. **`src/data/constants.js`** — WhatsApp number, phone numbers, email, addresses, opening hours, and all five verticals' content live here in one place. Change something once and every page that uses it updates.
2. **`src/pages/Testimonials.jsx`** (and the Home page teaser) — currently placeholder quotes. Swap in real feedback.
3. **Opening hours** — still a placeholder in `constants.js` (`OPENING_HOURS`).
4. **Colors** — CSS variables at the top of `src/App.css` (`--accent`, `--accent2`, `--bg`, etc.) if you want to match an existing brand palette.

## Notes

- Built with Vite + React Router — no Tailwind dependency, plain CSS in `src/App.css`.
- The floating WhatsApp bubble (`src/components/WhatsAppButton.jsx`) appears on every page via `src/components/Layout.jsx`.
