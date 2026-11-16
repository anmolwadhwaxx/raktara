export const ELIGIBILITY_QUESTIONS = [
  {
    id: 1,
    title: "Age Parameters",
    question: "Are you between 18 and 65 years of age?",
    helper: "First-time voluntary donors must be under 60 years old in accordance with national transfusion criteria.",
    disqualifyingIf: "no",
    failMessage: "Donors must be between 18 and 65 years old for circulatory safety during hemodynamic shift.",
    category: "Physiological Criteria"
  },
  {
    id: 2,
    title: "Body Weight & Hemodynamic Reserve",
    question: "Do you weigh at least 45 kg (or 50 kg for platelet apheresis)?",
    helper: "A standard 350ml-450ml donation represents less than 13% of blood volume in individuals over 45 kg.",
    disqualifyingIf: "no",
    failMessage: "Minimum weight threshold ensures rapid hemodynamic recovery without post-donation vasovagal syncope.",
    category: "Physiological Criteria"
  },
  {
    id: 3,
    title: "Erythropoietic Recovery Interval",
    question: "Has it been at least 90 days (males) or 120 days (females) since your last whole blood donation?",
    helper: "Platelet apheresis donors need only 14 days between procedures.",
    disqualifyingIf: "no",
    failMessage: "Bone marrow erythropoiesis requires a full recovery cycle to replenish red cell and ferritin iron stores.",
    category: "Hematological Recovery"
  },
  {
    id: 4,
    title: "Acute Infection & Febrile Episodes",
    question: "Are you symptom-free today with normal body temperature and no active viral or bacterial infection?",
    helper: "No sore throat, active cough, or systemic viral malaise within the last 72 hours.",
    disqualifyingIf: "no",
    failMessage: "Please wait until you have been fully asymptomatic for a minimum of 7 consecutive days.",
    category: "Infectious Safety"
  },
  {
    id: 5,
    title: "Pharmacological Deferral",
    question: "Have you taken therapeutic antibiotics, systemic anticoagulants, or immunosuppressants in the last 7 days?",
    helper: "Standard routine multivitamins and non-steroidal analgesics taken >48 hours ago are safe.",
    disqualifyingIf: "yes",
    failMessage: "A 7 to 14-day clearance interval is necessary post-antibiotic therapy to prevent bacterial seed transmission.",
    category: "Pharmacology"
  },
  {
    id: 6,
    title: "Percutaneous & Micro-Invasive Procedures",
    question: "Have you had a tattoo, body piercing, acupuncture, or cosmetic micro-pigmentation in the past 6 months?",
    helper: "Prevents window-period transmission of transfusion-transmitted hepatitis B, hepatitis C, and retroviruses.",
    disqualifyingIf: "yes",
    failMessage: "A mandatory 6-month deferral window ensures standard viral nucleic acid screening sensitivity.",
    category: "Viral Safety"
  },
  {
    id: 7,
    title: "Surgical Intervention & Dental Extractions",
    question: "Have you undergone any major surgery or dental surgical tooth extraction within the previous 6 months?",
    helper: "Minor dental cleaning requires only a 48-hour deferral.",
    disqualifyingIf: "yes",
    failMessage: "Surgical tissue recovery and microvascular healing must be completely stabilized.",
    category: "Surgical Deferral"
  },
  {
    id: 8,
    title: "Pregnancy & Lactation Protocol",
    question: "Are you currently pregnant, delivered within the last 12 months, or currently actively nursing?",
    helper: "Preserves essential maternal iron and folate stores during gestation and postpartum nursing.",
    disqualifyingIf: "yes",
    failMessage: "A 12-month deferral window post-delivery protects maternal-infant hematological balance.",
    category: "Maternal Health"
  },
  {
    id: 9,
    title: "Cardiovascular & Chronic Pathologies",
    question: "Do you have any documented history of ischemic heart disease, uncontrolled hypertension, epilepsy, or hepatitis?",
    helper: "Mild essential hypertension controlled on a single stable oral anti-hypertensive may be reviewed by the medical officer.",
    disqualifyingIf: "yes",
    failMessage: "Pre-existing cardiovascular compromise poses acute risks during standard fluid volume reduction.",
    category: "Chronic Wellness"
  }
];
