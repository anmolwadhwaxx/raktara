export const BLOOD_COMPATIBILITY = {
  "O-": {
    group: "O-",
    antigens: "None",
    antibodies: "Anti-A, Anti-B",
    redCells: {
      canDonateTo: ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
      canReceiveFrom: ["O-"],
      badge: "Universal RBC Donor",
      clinicalRule: "Lacks A, B, and Rh(D) surface antigens. Can be safely infused into any recipient in emergent uncrossmatched trauma resuscitation."
    },
    plasma: {
      canDonateTo: ["O-", "O+"],
      canReceiveFrom: ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
      badge: "Universal Plasma Recipient",
      clinicalRule: "Contains both Anti-A and Anti-B antibodies; its plasma can only be transfused to type O recipients."
    }
  },
  "O+": {
    group: "O+",
    antigens: "Rh(D)",
    antibodies: "Anti-A, Anti-B",
    redCells: {
      canDonateTo: ["O+", "A+", "B+", "AB+"],
      canReceiveFrom: ["O+", "O-"],
      badge: "High Emergency Demand",
      clinicalRule: "Can donate RBCs to any Rh-positive recipient (over 85% of general population)."
    },
    plasma: {
      canDonateTo: ["O+", "O-"],
      canReceiveFrom: ["O+", "A+", "B+", "AB+"],
      badge: "Plasma Standard",
      clinicalRule: "Plasma contains Anti-A and Anti-B. Only compatible with O patients."
    }
  },
  "A-": {
    group: "A-",
    antigens: "A",
    antibodies: "Anti-B",
    redCells: {
      canDonateTo: ["A-", "A+", "AB-", "AB+"],
      canReceiveFrom: ["A-", "O-"],
      badge: "Selective Donor",
      clinicalRule: "Can donate red cells to type A and AB recipients lacking Rh antibodies."
    },
    plasma: {
      canDonateTo: ["A-", "A+", "O-", "O+"],
      canReceiveFrom: ["A-", "AB-"],
      badge: "Plasma Donor",
      clinicalRule: "Contains Anti-B antibody. Avoid in B or AB recipients."
    }
  },
  "A+": {
    group: "A+",
    antigens: "A, Rh(D)",
    antibodies: "Anti-B",
    redCells: {
      canDonateTo: ["A+", "AB+"],
      canReceiveFrom: ["A+", "A-", "O+", "O-"],
      badge: "Common Recipient",
      clinicalRule: "Compatible with A+ and AB+ red cell recipients."
    },
    plasma: {
      canDonateTo: ["A+", "O+"],
      canReceiveFrom: ["A+", "AB+"],
      badge: "Dual Matched",
      clinicalRule: "Contains Anti-B. Frequently used for pediatric plasma exchange in type A infants."
    }
  },
  "B-": {
    group: "B-",
    antigens: "B",
    antibodies: "Anti-A",
    redCells: {
      canDonateTo: ["B-", "B+", "AB-", "AB+"],
      canReceiveFrom: ["B-", "O-"],
      badge: "Rare Group",
      clinicalRule: "Rare phenotype across Asia (~2-3%). Critical for matching chronic thalassemia patients."
    },
    plasma: {
      canDonateTo: ["B-", "B+", "O-", "O+"],
      canReceiveFrom: ["B-", "AB-"],
      badge: "Anti-A Neutral",
      clinicalRule: "Contains Anti-A. Incompatible with type A or AB red cells."
    }
  },
  "B+": {
    group: "B+",
    antigens: "B, Rh(D)",
    antibodies: "Anti-A",
    redCells: {
      canDonateTo: ["B+", "AB+"],
      canReceiveFrom: ["B+", "B-", "O+", "O-"],
      badge: "High Asian Prevalence",
      clinicalRule: "Most widely prevalent blood group in South Asia. Critical for routine elective surgeries and oncological support."
    },
    plasma: {
      canDonateTo: ["B+", "O+"],
      canReceiveFrom: ["B+", "AB+"],
      badge: "Standard Plasma",
      clinicalRule: "Contains Anti-A. Safe for type B and O recipients."
    }
  },
  "AB-": {
    group: "AB-",
    antigens: "A, B",
    antibodies: "None",
    redCells: {
      canDonateTo: ["AB-", "AB+"],
      canReceiveFrom: ["AB-", "A-", "B-", "O-"],
      badge: "Ultra Rare Phenotype",
      clinicalRule: "Rarest blood group in India (<0.5%). Preserved in component reserves with priority matching."
    },
    plasma: {
      canDonateTo: ["AB-", "AB+", "A-", "A+", "B-", "B+", "O-", "O+"],
      canReceiveFrom: ["AB-"],
      badge: "Universal Plasma Donor",
      clinicalRule: "Contains zero antibodies against A or B antigens. Safe for emergency plasma and cryoprecipitate transfusions in all patients."
    }
  },
  "AB+": {
    group: "AB+",
    antigens: "A, B, Rh(D)",
    antibodies: "None",
    redCells: {
      canDonateTo: ["AB+"],
      canReceiveFrom: ["AB+", "AB-", "A+", "A-", "B+", "B-", "O+", "O-"],
      badge: "Universal RBC Recipient",
      clinicalRule: "Can receive red blood cells from every blood group safely in clinical emergencies."
    },
    plasma: {
      canDonateTo: ["AB+"],
      canReceiveFrom: ["AB+", "AB-", "A+", "B+", "O+"],
      badge: "Universal Plasma Recipient",
      clinicalRule: "Lacks ABO antibodies. Can receive plasma from any matched ABO donor."
    }
  }
};
