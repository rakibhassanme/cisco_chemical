# Cisco Chemicals - Enterprise B2B Manufacturing Platform 🧪

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Payload CMS](https://img.shields.io/badge/Payload-CMS-green?style=for-the-badge&logo=payload)](https://payloadcms.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-latest-blue?style=for-the-badge&logo=postgresql)](https://www.postgresql.org/)
[![Stripe](https://img.shields.io/badge/Stripe-Payments-blueviolet?style=for-the-badge&logo=stripe)](https://stripe.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini-2.5_Flash-orange?style=for-the-badge&logo=google-gemini)](https://deepmind.google/technologies/gemini/)
[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge&logo=vercel)](https://cisco-chemical.vercel.app)

Cisco Chemicals is a high-performance, enterprise-grade B2B platform designed for chemical manufacturing distribution. It combines a robust e-commerce engine with an AI-driven sales assistant and a sophisticated admin command center.

---

## 🔗 Live Experience
- **Production URL:** [cisco-chemical.vercel.app](https://cisco-chemical.vercel.app)

---

## 🌟 Key Features

### 🤖 RAG-Based AI Assistant
- **Context-Aware Support:** Uses Retrieval-Augmented Generation (RAG) with Google Gemini 2.5 Flash to provide accurate shipping, safety, and pricing data based on real-time inventory.
- **Enterprise Automation:** Handles complex bulk quote inquiries automatically.

### 📊 Executive Admin Dashboard
- **Data Visualization:** Interactive Recharts (Area, Donut, Bar) for monitoring sales velocity and quote conversion.
- **Role-Based Access (RBAC):** Granular permissions for Admins and Sales Managers.

### 📄 Intelligent Commerce Flow
- **Dynamic PDF Invoices:** Automated professional invoice generation for every order via `@react-pdf/renderer`.
- **Transactional Emails:** Instant notifications via **Resend** when quotes are approved or orders shipped.
- **Bulk Quote System:** Specialized Request for Quote (RFQ) workflow for industrial-scale purchasing.

---

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router), React 19
- **CMS:** Payload CMS 3.0 (Headless)
- **Database:** PostgreSQL (via `@payloadcms/db-postgres`)
- **AI Integration:** Google Gemini 2.5 Flash (via Vercel AI SDK `@ai-sdk/google`)
- **PDF Generation:** React PDF (`@react-pdf/renderer`)
- **Analytics:** Recharts
- **Payments:** Stripe Integration
- **Emails:** Resend API
- **Styling:** Tailwind CSS v4 + Shadcn UI
- **Animations:** Framer Motion

---

## 🚀 Local Development Setup

### 1. Clone & Install

```bash
git clone https://github.com/justrakibhassan/cisco_chemical.git
cd cisco_chemical
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
DATABASE_URI=your_postgres_uri
PAYLOAD_SECRET=your_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000

# AI Configuration
GEMINI_API_KEY=your_gemini_key

# Payments & Email
STRIPE_SECRET_KEY=your_stripe_key
RESEND_API_KEY=your_resend_key
```

### 3. Run Development

```bash
npm run dev
```

---

## 👨‍💻 Author

Designed & developed with passion by [Rakib Hassan](https://rakibhassan.vercel.app).
