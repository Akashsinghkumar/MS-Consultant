# Faculty registration with Google Sheets

The website sends the faculty form through its Node server to Apps Script. Apps Script creates a ₹500 Razorpay Payment Link, records the pending registration in Google Sheets, and assigns a registration ID after Razorpay reports full payment. The confirmation page displays the ID. A five-minute trigger also checks pending payments if the browser is closed.

## Google setup

1. Create a Google Sheet. Copy its spreadsheet ID from the URL between `/d/` and `/edit`.
2. Open **Extensions → Apps Script**. Copy the contents of `apps-script/Faculty.gs` into the editor and save.
3. In **Project Settings → Script Properties**, add the following values.
   - `SPREADSHEET_ID` — your spreadsheet ID
   - `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` — Razorpay API credentials
   - `SITE_BASE_URL` — the website origin, such as `https://www.example.com`
   - `CV_FOLDER_ID` — optional Google Drive folder ID for CV uploads. Without it, applicants must leave the CV empty.
4. Run `setupFaculty` in the editor and authorize the requested services. This creates the **Faculty Registrations** tab and the reconciliation trigger.
5. Select **Deploy → New deployment → Web app**. Execute as the deploying account and choose access for anyone, where permitted by your Google account. Copy the deployed URL ending in `/exec`.

See the [Google web app guide](https://developers.google.com/apps-script/guides/web) and [trigger guide](https://developers.google.com/apps-script/guides/triggers/installable).

## Website setup

Copy `.env.example` to `.env` for local development and set `APPS_SCRIPT_URL` to the deployed `/exec` URL. On Hostinger set that variable in the Node.js web app environment settings. Set `SITE_BASE_URL` in Apps Script to the actual website origin.

Run `npm run dev` locally. For the built app run `npm run build` followed by `npm start`. Deploy the Node server on Hostinger so the `/api/faculty/` routes are available. Static-only hosting will not run these routes.

Use Razorpay test-mode credentials for testing. After changing Apps Script code, update the web app deployment to a new version. Google Apps Script and Razorpay have service limits that apply to this flow.

The sheet stores pending submissions and paid registrations. IDs use the year in India time and increment for paid registrations, for example `MSC-FAC-2026-0001`. Keep the ID column intact so subsequent numbers can be calculated. The sheet includes contact details, payment IDs, timestamps, profile details and an optional CV link.

The previous SQLite database is no longer used. Existing SQLite records are not automatically migrated to Sheets.
