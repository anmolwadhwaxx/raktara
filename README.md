# RAKTARA — Every Drop. A Connected Lifeline.

**RAKTARA** is an advanced, production-ready national blood donation, transfusion telemetry, and rapid emergency dispatch platform. Designed with clinical precision, privacy-preserving donor tokenization, and multi-component biological inventory tracking, RAKTARA bridges voluntary donors, community mobilization drives, and accredited trauma centers.

---

## 🌟 Key Capabilities & Architectural Innovations

### 1. Component-Level Biological Inventory
- Beyond coarse whole-blood tracking: granular real-time reserves for **Packed Red Blood Cells (PRBC)**, **Single Donor Platelets (SDP)**, **Fresh Frozen Plasma (FFP)**, **Cryoprecipitate (CRYO)**, and **Whole Blood (WB)**.
- Telemetry cold-chain sensor monitoring (`2.8°C` optimal chiller band, `-30°C` plasma freezers, and `22°C` platelet agitators).
- Live restock alerts and critical reserve threshold warnings (< 4 units).

### 2. 5-Stage Emergency Requisition Dispatch Timeline
- Real-time chain-of-custody tracking for critical ICU/ER trauma emergencies:
  1. **Triage Requisition Logged**
  2. **Accredited Center Allocated**
  3. **Certified Voluntary Donors Alerted**
  4. **Cold-Chain Transit En Route**
  5. **Delivered & Transfusion Ready**
- Accessible across public emergency banners, donor dashboards, and hospital EHR consoles.

### 3. Privacy-Preserving Digital Blood Passport
- De-identified donor credentials replacing personal PII with cryptographic donor IDs (`RAKTARA-DONOR-8821`).
- Dynamic QR code generation for streamlined drive check-in.
- Automated clinical deferral countdowns (90-day erythropoietic interval, iron restoration calculations).

### 4. 30-Minute Staggered Drive Slot Booking
- Community and corporate drives feature structured 30-minute time-slot capacity engines.
- Instant digital appointment confirmation passes (`PASS-RAKTARA-XXXX`) with venue routing and cancellation safeguards.

### 5. Interactive Immunological Cross-Match Engine
- Full ABO and Rh(D) antigen matrix simulation.
- Toggle between Packed Red Blood Cells (PRBC) and Fresh Frozen Plasma (FFP) reverse compatibility.
- Highlights universal red cell donors (O-) and universal plasma donors (AB+).

### 6. Hospital EHR & Blood Center Console
- Accredited facility administration with 1-click stage advancement for emergency requisitions.
- Real-time stock adjustments per component and blood group.

---

## 🔐 Data Privacy & Compliance Framework

- **PII Stripped**: All personal individual names, personal mobile numbers, and residential street addresses have been replaced with anonymized tokens, masked clinical personas, and official institutional switchboards.
- **Accreditation Alignment**: Calibrated to NABH, CDSCO, and National Blood Transfusion Council (NBTC) operational benchmarks.

---

## 🚀 Quick Start & Development

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Create optimized production build
npm run build

# Preview production build
npm run preview
```

---

## 🔑 Demo Access Profiles

The login portal includes 1-click dummy access for testing all platform roles:
- **Voluntary Blood Donor**: `donor@raktara.org` (Pass: `donor123`)
- **Hospital Blood Bank Administrator**: `admin@apex.raktara.org` (Pass: `admin123`)
- **Community Drive Coordinator**: `coordinator@drives.raktara.org` (Pass: `drive123`)
