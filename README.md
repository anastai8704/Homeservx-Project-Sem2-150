# HomeServX

[Architecture](docs/ARCHITECTURE.md) · [Security policy](SECURITY.md) · [Security operations](docs/SECURITY-OPERATIONS.md)

[![CI](https://github.com/anastai8704/Homeservx-Project-Sem2-150/actions/workflows/dependency-audit.yml/badge.svg?branch=main)](https://github.com/anastai8704/Homeservx-Project-Sem2-150/actions/workflows/dependency-audit.yml)

**Full-stack home service booking platform | Academic team project**

![MERN Stack](https://img.shields.io/badge/Stack-MERN-15803D?style=flat-square)
![Razorpay](https://img.shields.io/badge/Payments-Razorpay-2563EB?style=flat-square)
![Project](https://img.shields.io/badge/Status-Academic%20Project-475569?style=flat-square)

HomeServX connects customers with home service providers for services such as electrical repairs, plumbing, AC repair and home cleaning. The application is organized around customer, service provider, worker and admin interfaces.

## Features and modules

- Customer registration, login and service browsing
- Service provider dashboards and service management
- Worker dashboard and service assignment workflow
- Admin dashboard and service provider requests
- Razorpay payment integration
- Cloudinary file and image uploads

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, Bootstrap, Axios |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Integrations | Razorpay, Cloudinary |
| Development | npm, Git, GitHub |

## My contribution

**Anas Tai** — Razorpay payment gateway integration and project documentation, as part of an MCA academic team project at Uka Tarsadia University.

## Repository structure

```text
src/
  admin/
  customer/
  serviceProvider/
  worker/
  component/
backend/
  config/
  controllers/
  models/
  routes/
  server.js
package.json
```

## Local development

Prerequisites: Node.js 22.12+ (Node 22 LTS recommended), npm, MongoDB and your own development credentials for Razorpay and Cloudinary.

Install frontend dependencies from the repository root:

```bash
npm ci
```

Install backend dependencies:

```bash
cd backend
npm ci
```

Create a local `backend/.env` before starting the backend. Use your own development values for `MONGO_URI`, `PORT`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`. Never commit real credentials. Generate a fresh JWT_SECRET with a cryptographically secure generator (for example, node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"). Set CORS_ORIGINS to exact frontend origins; production requires HTTPS. Old login tokens will no longer work. Sign in again after updating configuration. The server defaults to port 5000. After creating `backend/.env` from the [configuration template](backend/.env.example), run `npm start` inside `backend/`.

In a separate terminal, start the frontend from the repository root:

```bash
npm start
```

Open http://localhost:3000 for local development.

Other frontend commands: `npm test` and `npm run build` (output in `build/`). Vite preserves the development port 3000. Backend regression tests use an isolated local MongoDB and mocked Razorpay/Cloudinary calls; set `HSX_TEST_MONGO_URI=mongodb://127.0.0.1:27017/homeservx_test` before running `npm test` in `backend/`.

## Project status

Academic project; no live deployment is currently provided. GitHub Actions runs frontend regression tests/build and backend integration checks with isolated MongoDB and mocked external integrations. The latest verified main-branch run passed. Local setup and live gateway behavior have not been independently exercised.

## Connect

[Anas Tai on LinkedIn](https://www.linkedin.com/in/anastai) · [GitHub profile](https://github.com/anastai8704)

## Security and demo limitations

- Public signup creates customer/provider accounts only. Admin/worker roles must be assigned by a trusted database operator to a verified account; no public admin registration endpoint exists. Provider profiles must be accepted by an admin and linked to the account ID before adding services. Existing unlinked profiles require a trusted operator to verify the provider identity and set ownerId to the corresponding verified User ID; no automatic email-only linking is performed. Do not grant roles to unverified accounts.
- The payment demo retains the fixed INR 500 AC-repair price. Orders are stored with their owner before verification. Verification checks the gateway signature and captured amount/currency/order, and atomically records success. Configure automatic capture in Razorpay test mode. Webhook reconciliation, refunds, booking-based pricing and live payment validation are not implemented. Do not use this academic demo for real payments without those controls and review.
- Uploads accept authenticated JPEG/PNG/WebP images up to 5 MB. Returned Cloudinary URLs are public; never upload identity documents or confidential files. The preview list is local to the current upload session. Image signature checks are not malware scanning.
- Authentication uses a bearer token stored by the existing UI in localStorage; XSS can still steal it. Rate limits are per process and require a shared store and trusted proxy configuration for production. Existing exposed credentials must be rotated separately. This is not a production security certification.
