# Bansos Watch

Bansos Watch brings social assistance reports into one place. Users can submit a report and browse the report list. Administrators have separate dashboard and verification views.

## Try the review queue

Open [client/public/demo.html](client/public/demo.html) in a browser or choose **Explore a sample dashboard** on the login page. Filter by status, review a case, then verify it or record a reason for rejection. The counts reflect your decisions. **Reset demo** restores the fictional reports.

![Review queue showing fictional social assistance reports](docs/preview.jpg)

The demo uses in-memory records and requires no server, login, or API keys. It never accesses the real report queue. Reloading discards decisions.

## Project layout

| Area | Entry point | Responsibilities |
| --- | --- | --- |
| Web app | [Client routes](client/src/routes.jsx) | Registration, sign-in, report forms, and admin views |
| REST API | [Server](server/index.js) | Authentication, users, and reports |
| API reference | [Endpoint documentation](server/API%20Docs.md) | Request formats and response examples |

## Local development

Use Node.js, npm, and a development MongoDB database. Prepare environment variables in each package before starting it.

- **Server** — Set `MONGODB_URI` and `JWT_SECRET`. The mail integration reads `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, and `EMAIL_PASS`. Use a test mailbox.
- **Client** — Set `VITE_BASE_URL` to the API origin, such as `http://localhost:3000`. Image uploads use `VITE_REACT_APP_CLOUDINARY_NAME` and `VITE_REACT_APP_CLOUDINARY_PRESET`. Browser variables are public.

Start the API in one terminal.

```sh
cd server
npm ci
npm start
```

In another terminal, start the web app from the repository root.

```sh
cd client
npm ci
npm run dev
```

Open the URL printed by Vite. Use fictional identities, locations, and attachments when testing the reporting workflow.
