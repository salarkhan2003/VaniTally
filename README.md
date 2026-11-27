<div align="center">

<img src="docs/vanitally-header-3d.svg" alt="VaniTally — Vernacular Voice Mandi Ledger" width="100%" />

<br />

<p>
  <img src="https://img.shields.io/badge/Languages-8%20Indian%20Vernaculars-163a2e?style=for-the-badge" alt="8 Indian Languages" />
  <img src="https://img.shields.io/badge/Voice-24kHz%20Natural%20TTS-c97b36?style=for-the-badge" alt="24kHz Natural Voice" />
  <img src="https://img.shields.io/badge/React-19-163a2e?style=for-the-badge&logo=react&logoColor=f6f5f0" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-163a2e?style=for-the-badge&logo=typescript&logoColor=f6f5f0" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Express-Node%2022-c97b36?style=for-the-badge&logo=nodedotjs&logoColor=ffffff" alt="Node 22 Express" />
  <img src="https://img.shields.io/badge/Docker-Ready-163a2e?style=for-the-badge&logo=docker&logoColor=f6f5f0" alt="Docker Ready" />
</p>

<br />

<img src="src/assets/images/readme_hero_3d_1795779035601.jpg" alt="VaniTally 3D Isometric Voice Ledger Diorama" width="100%" />

<p>
  <em>Speak a wholesale trade in Hindi, Telugu, Kannada, Tamil, Malayalam, Gujarati, Marathi, or Indian English — get exact rupee totals, natural voice confirmation, and an instant WhatsApp Patti slip.</em>
</p>

</div>

---

## What is VaniTally?

**VaniTally** is a hands-free vernacular voice ledger designed for **Indian agricultural wholesale markets (Mandis)**. Commission agents (**Arhatiyas**) and market clerks work on fast, loud auction floors where writing paper slips and manually calculating deductions slows down settlements and creates credit (**Udhaar**) disputes.

With VaniTally, you simply speak the trade once:

> *"Suresh kisan, 18 bora pyaz, 1100 ka bhav, 4% commission kaat ke 5000 cash diya, baaki udhaar"*

VaniTally immediately extracts every field, computes exact rupee arithmetic deterministically, guards against missing prices, reads the final summary back in a **clear, natural human voice**, saves the record persistently, and generates a formatted **WhatsApp Patti** receipt ready to share.

---

## 3D Trade-to-Patti Workflow

<div align="center">
  <img src="src/assets/images/readme_workflow_3d_1795779036666.jpg" alt="VaniTally 4-Stage 3D Isometric Workflow" width="100%" />
</div>

| Stage | Step | What Happens |
| :---: | :--- | :--- |
| **01** | **Vernacular Voice Capture** | Speak in any of 8 supported Indian languages (or tap a 1-click sample deal / type directly). Understands native scripts, regional digits, spoken numbers, and local crop/unit vocabulary. |
| **02** | **Deterministic Math & Guardrail** | Computes Gross Amount, Arhat Commission (`0–50%`), Net Payable, and Baaki Udhaar deterministically. If a critical field (Party, Quantity, or Rate) is missing, saving pauses and highlights it in amber. |
| **03** | **Natural Human Voice Read-Back** | Plays back a warm, clear 24kHz WAV voice confirmation in the selected language via the server-side Gemini TTS service with LRU caching and an instant Stop Voice control. |
| **04** | **WhatsApp Patti & Ledger Store** | Saves atomically to the persistent ledger store, formats a ready-to-share WhatsApp Patti slip, tracks 1-tap Udhaar settlements, and exports RFC-4180 formula-safe CSV files. |

---

## Key Capabilities

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Vernacular Voice &amp; Inline Corrections</h3>
      <p>Parses both Romanized mixed speech (Hinglish, Tenglish, Tanglish) and native Unicode scripts/digits. Update a single field by voice—such as <code>"Rate 1150 kar do"</code> or a bare number reply like <code>"850"</code>—without wiping the active deal.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Natural 24kHz Human Voice Read-Back</h3>
      <p>Replaces robotic browser speech synthesis with a server-side <code>POST /api/tts</code> endpoint powered by <code>gemini-3.8-flash-lite-tts</code>, tailored for clear Indian vernacular cadence with instant server-side caching.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Zero-Guesswork Accounting Math</h3>
      <p>All financial math (<code>grossAmount</code>, <code>commissionAmount</code>, <code>netPayable</code>, <code>udhaar</code>) is calculated identically in shared TypeScript modules on both client and server—never delegated to probabilistic guesswork.</p>
    </td>
    <td width="50%" valign="top">
      <h3>WhatsApp Patti &amp; Formula-Safe CSV</h3>
      <p>Generates itemized Mandi Patti slips with 1-tap Copy and direct <code>wa.me</code> sharing. Export filtered or full ledgers as RFC-4180 CSV protected against spreadsheet formula injection.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Mobile-First Field Ergonomics</h3>
      <p>Designed for one-handed phone use on the Mandi floor: thumb-zone bottom navigation bar (<b>Voice</b>, <b>Patti</b>, <b>Ledger</b>, <b>About</b>), 44–52px touch targets, numeric keypads (<code>inputMode="decimal"</code>), and zero horizontal overflow.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Plain-Language About Page</h3>
      <p>Dedicated <b>About</b> view reachable from both the top bar and mobile bottom bar—explaining VaniTally, Mandi terminology (Mandi, Arhatiya, Patti, Udhaar), and sample phrases so anyone can understand the product in 30 seconds.</p>
    </td>
  </tr>
</table>

---

## Supported Languages

VaniTally natively recognizes regional synonyms for **farmers/buyers**, **units** (`bora`, `basta`, `crate`, `quintal`, `kilo`), **commodities** (`pyaz`, `mirchi`, `tamatar`, `aloo`, `dhan`, `haldi`), **rates**, **commissions**, and **cash/credit** across 8 Indian languages:

| Language | Code | Native Script | Sample Spoken Utterance |
| :--- | :---: | :---: | :--- |
| **Hindi / Hinglish** | `hi-IN` | हिन्दी | `Suresh kisan, 18 bora pyaz, 1100 ka bhav, 4% commission kaat ke 5000 cash diya, baaki udhaar` |
| **Telugu / English** | `te-IN` | తెలుగు | `Lakshmi rythu, 22 basta mirchi, 4500 rate, 3% commission, 30000 cash ichanu, baki udhaar` |
| **Kannada / English** | `kn-IN` | ಕನ್ನಡ | `Basavaraj raitha, 20 cheela eerulli, 1250 bele, 3% commission, 10000 nagadu kotte, baki saala` |
| **Tamil / English** | `ta-IN` | தமிழ் | `Murugan vivasayi, 16 mootai vengayam, 1400 vilai, 2% commission, 8000 rokkam kuduthen, baaki kadan` |
| **Malayalam / English** | `ml-IN` | മലയാളം | `Thomas karshakan, 12 chaakku mulaku, 4200 vila, 3% commission, 20000 panam thannu, baaki` |
| **Gujarati / English** | `gu-IN` | ગુજરાતી | `Patel khedut, 25 guni dungri, 950 bhav, 4% commission, 12000 rokda aapya, baki udhaar` |
| **Marathi / English** | `mr-IN` | मराठी | `Ganesh shetkari, 30 goni kanda, 1300 dar, 4% dalali, 15000 rokh dile, baaki udhaar` |
| **Indian English** | `en-IN` | English | `Mahadev buyer, 10 quintal haldi, 7200 rate, 2% commission, 40000 cash paid` |

---

## System Architecture

```mermaid
flowchart LR
    A["Mobile / Desktop Browser<br/>React 19 + Tailwind v4"] -->|"Voice / Tap Utterance"| B["Vernacular Mandi Parser<br/>8 Languages + Unicode Digits"]
    B -->|"Live Draft + Guardrail"| C["Deterministic Ledger Math<br/>shared/ledgerTypes.ts"]
    A <-->|"REST JSON /api/ledger"| D["Express Server<br/>Node 22 TypeScript"]
    D <-->|"Atomic Temp-Write + Rename"| E[("Persistent Store<br/>data/ledger.json")]
    A -->|"POST /api/tts"| D
    D -->|"24kHz WAV + LRU Cache"| F["Gemini 3.8 Flash Lite TTS<br/>Server-Side @google/genai"]
```

---

## API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check (`{ ok: true, service: "vanitally" }`) |
| `GET` | `/api/ledger` | Returns all persisted ledger entries and aggregated daily totals |
| `POST` | `/api/ledger` | Validates inputs, computes deterministic totals, and atomically persists a new slip |
| `PATCH` | `/api/ledger/:id` | Updates `cashPaid` and recalculates pending Udhaar for an existing entry |
| `DELETE` | `/api/ledger/:id` | Deletes a ledger entry and returns updated entries and totals |
| `POST` | `/api/ledger/reset` | Restores the sample demo Mandi ledger |
| `POST` | `/api/tts` | Synthesizes natural 24kHz WAV speech (`{ text, language }`) via server-side Gemini TTS |

---

## Quick Start

### 1. Local Development

```bash
# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Add your GEMINI_API_KEY in .env for natural voice read-back

# Start Express + Vite dev server on http://localhost:3000
npm run dev
```

### 2. Production Build & Run

```bash
# Build static client bundle into dist/
npm run build

# Run TypeScript check and full test suite
npm run lint
npm test

# Start production server on port 3000
NODE_ENV=production npm start
```

### 3. Docker & Docker Compose

```bash
# Build and launch with persistent ledger volume (/app/data)
docker compose up --build -d
```

Pass `GEMINI_API_KEY` via your container environment or `.env` file to enable natural human voice read-back in Docker.

---

## Project Structure

```text
.
├── docs/
│   └── vanitally-header-3d.svg     # 3D isometric vector README banner
├── server/
│   ├── ledgerStore.ts              # Validated atomic JSON ledger persistence
│   └── ttsService.ts               # Server-side Gemini 3.8 TTS + LRU audio cache
├── shared/
│   └── ledgerTypes.ts              # Shared types, INR formatting & deterministic math
├── src/
│   ├── assets/images/              # Generated 3D visual assets
│   ├── components/
│   │   ├── AboutPage.tsx           # Dedicated plain-language About VaniTally page
│   │   ├── DealInspector.tsx       # Editable fields, missing-rate guardrail & voice controls
│   │   ├── LedgerList.tsx          # Filterable ledger, 1-tap Udhaar settlement & CSV export
│   │   ├── MobileBottomNav.tsx     # Thumb-zone mobile bottom navigation bar
│   │   ├── PattiPreview.tsx        # Live WhatsApp Patti preview, copy & wa.me share
│   │   ├── SummaryStrip.tsx        # Running Volume, Cash, Udhaar & Commission KPIs
│   │   ├── TopBar.tsx              # Responsive 3-zone header navigation
│   │   └── VoiceConsole.tsx        # 8-language selector, push-to-talk & 1-tap samples
│   ├── utils/
│   │   ├── csvExport.ts            # RFC-4180 CSV builder with formula-injection protection
│   │   └── mandiParser.ts          # 8-language parser, inline edits & Patti formatter
│   ├── App.tsx                     # Root SPA state, page routing & WAV audio playback
│   ├── index.css                   # Tailwind CSS v4 theme & mobile utilities
│   └── main.tsx                    # React 19 entry point
├── tests/
│   └── vanitally.test.ts           # Unit + End-to-End Express API test suite (9 tests)
├── server.ts                       # Express API server & Vite/static host
├── Dockerfile                      # Production container definition
└── docker-compose.yml              # Container orchestration with persistent volume
```

---

## Testing & Verification

The test suite (`tests/vanitally.test.ts`) runs natively with Node 22's built-in test runner (`npm test`) and verifies:

- Full deal parsing across all **8 Indian languages** (Romanized + native Unicode scripts & regional digits)
- Missing-field guardrail pausing saves + inline voice corrections without wiping active state
- WhatsApp Patti generation and localized spoken scripts across all 8 languages
- Negative-math clamping and daily ledger total aggregation
- End-to-end Express API persistence, validation, security headers, 404/400 JSON error handling, Udhaar settlement, deletion, demo reset, and `/api/tts` input validation
- RFC-4180 CSV export with spreadsheet formula-injection sanitization

<div align="center">
  <br />
  <sub>Built for fast, transparent Indian Mandi commerce — <strong>VaniTally</strong></sub>
</div>
