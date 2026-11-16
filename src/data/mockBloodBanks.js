export const INITIAL_BLOOD_BANKS = [
  {
    id: "bank-del-01",
    name: "Apex Regional Trauma & Transfusion Institute",
    tier: "Level-1 Trauma Center",
    category: "Government Tertiary Care",
    state: "Delhi NCR",
    district: "South Delhi",
    city: "New Delhi",
    campus: "Medical Knowledge Park, Ring Road",
    pincode: "110029",
    contactRelay: "1800-RAKTARA-101",
    helpline: "+91 11 4000 8100",
    email: "transfusion@apex-institute.raktara.org",
    timing: "24/7 Transfusion Active",
    verified: true,
    accreditation: "NABH & ISO-15189 Certified",
    coldChainTemp: "2.8°C (Optimal)",
    coordinates: { lat: 28.5672, lng: 77.2100 },
    lastUpdated: "5 mins ago",
    components: ["PRBC", "SDP", "FFP", "CRYO", "WB"],
    stock: {
      "O+": 46, "O-": 8, "A+": 28, "A-": 6, "B+": 42, "B-": 4, "AB+": 14, "AB-": 3
    },
    componentStock: {
      "PRBC": 128,
      "SDP": 22,
      "FFP": 84,
      "CRYO": 35,
      "WB": 18
    }
  },
  {
    id: "bank-del-02",
    name: "National Blood Transfusion Services Complex",
    tier: "National Reference Center",
    category: "Accredited Humanitarian Network",
    state: "Delhi NCR",
    district: "Central Delhi",
    city: "New Delhi",
    campus: "Institutional Area, Red Cross Enclave",
    pincode: "110001",
    contactRelay: "1800-RAKTARA-102",
    helpline: "+91 11 4000 8102",
    email: "dispatch@nbts-complex.raktara.org",
    timing: "24/7 Transfusion Active",
    verified: true,
    accreditation: "WHO Collaborating Standard",
    coldChainTemp: "3.2°C (Optimal)",
    coordinates: { lat: 28.6219, lng: 77.2090 },
    lastUpdated: "12 mins ago",
    components: ["PRBC", "SDP", "FFP", "CRYO"],
    stock: {
      "O+": 38, "O-": 5, "A+": 20, "A-": 3, "B+": 34, "B-": 3, "AB+": 9, "AB-": 2
    },
    componentStock: {
      "PRBC": 98,
      "SDP": 16,
      "FFP": 62,
      "CRYO": 24,
      "WB": 12
    }
  },
  {
    id: "bank-del-03",
    name: "Metro LifeCare Super Speciality Blood Bank",
    tier: "Comprehensive Cancer & Trauma Center",
    category: "Specialized Healthcare Trust",
    state: "Delhi NCR",
    district: "South Delhi",
    city: "New Delhi",
    campus: "Tughlakabad Healthcare Corridor",
    pincode: "110062",
    contactRelay: "1800-RAKTARA-103",
    helpline: "+91 11 4000 8103",
    email: "support@metrolifecare.raktara.org",
    timing: "24/7 Transfusion Active",
    verified: true,
    accreditation: "CAP & NABH Accredited",
    coldChainTemp: "2.4°C (Optimal)",
    coordinates: { lat: 28.5085, lng: 77.2625 },
    lastUpdated: "18 mins ago",
    components: ["PRBC", "SDP", "FFP", "WB"],
    stock: {
      "O+": 55, "O-": 9, "A+": 32, "A-": 7, "B+": 48, "B-": 5, "AB+": 16, "AB-": 4
    },
    componentStock: {
      "PRBC": 145,
      "SDP": 34,
      "FFP": 110,
      "CRYO": 40,
      "WB": 22
    }
  },
  {
    id: "bank-mum-01",
    name: "Coastal Institute of Medical Sciences & Blood Center",
    tier: "Level-1 Trauma & Oncology Center",
    category: "Government Tertiary Care",
    state: "Maharashtra",
    district: "Mumbai Metro",
    city: "Mumbai",
    campus: "Parel Medical Research District",
    pincode: "400012",
    contactRelay: "1800-RAKTARA-201",
    helpline: "+91 22 4000 9201",
    email: "transfusion@coastal-ims.raktara.org",
    timing: "24/7 Transfusion Active",
    verified: true,
    accreditation: "NABH Accredited",
    coldChainTemp: "2.9°C (Optimal)",
    coordinates: { lat: 19.0028, lng: 72.8427 },
    lastUpdated: "8 mins ago",
    components: ["PRBC", "SDP", "FFP", "CRYO", "WB"],
    stock: {
      "O+": 44, "O-": 7, "A+": 29, "A-": 4, "B+": 39, "B-": 5, "AB+": 13, "AB-": 2
    },
    componentStock: {
      "PRBC": 112,
      "SDP": 28,
      "FFP": 78,
      "CRYO": 30,
      "WB": 15
    }
  },
  {
    id: "bank-mum-02",
    name: "Western Regional Blood Logistics Hub",
    tier: "Regional Transfusion Directorate",
    category: "Charitable Medical Trust",
    state: "Maharashtra",
    district: "Mumbai Metro",
    city: "Mumbai",
    campus: "Bandra Reclamation Healthcare Zone",
    pincode: "400050",
    contactRelay: "1800-RAKTARA-202",
    helpline: "+91 22 4000 9202",
    email: "logistics@western-bloodhub.raktara.org",
    timing: "24/7 Transfusion Active",
    verified: true,
    accreditation: "ISO-9001 & NABH Certified",
    coldChainTemp: "3.1°C (Optimal)",
    coordinates: { lat: 19.0514, lng: 72.8291 },
    lastUpdated: "21 mins ago",
    components: ["PRBC", "SDP", "FFP"],
    stock: {
      "O+": 31, "O-": 4, "A+": 18, "A-": 2, "B+": 26, "B-": 2, "AB+": 7, "AB-": 1
    },
    componentStock: {
      "PRBC": 76,
      "SDP": 14,
      "FFP": 45,
      "CRYO": 18,
      "WB": 9
    }
  },
  {
    id: "bank-blr-01",
    name: "Deccan Metropolitan Blood Bank & Apheresis Unit",
    tier: "Level-1 Trauma & Transplant Center",
    category: "Government Tertiary Care",
    state: "Karnataka",
    district: "Bengaluru Urban",
    city: "Bengaluru",
    campus: "Fort Medical City Complex, Kalasipalya",
    pincode: "560002",
    contactRelay: "1800-RAKTARA-301",
    helpline: "+91 80 4000 7301",
    email: "apheresis@deccan-metro.raktara.org",
    timing: "24/7 Transfusion Active",
    verified: true,
    accreditation: "NABH Accredited",
    coldChainTemp: "2.6°C (Optimal)",
    coordinates: { lat: 12.9628, lng: 77.5753 },
    lastUpdated: "11 mins ago",
    components: ["PRBC", "SDP", "FFP", "CRYO", "WB"],
    stock: {
      "O+": 40, "O-": 6, "A+": 27, "A-": 4, "B+": 35, "B-": 4, "AB+": 11, "AB-": 2
    },
    componentStock: {
      "PRBC": 105,
      "SDP": 25,
      "FFP": 82,
      "CRYO": 28,
      "WB": 14
    }
  },
  {
    id: "bank-hyd-01",
    name: "Telangana Central Transfusion Medicine Institute",
    tier: "Regional Tertiary Hub",
    category: "Government Tertiary Care",
    state: "Telangana",
    district: "Hyderabad Metro",
    city: "Hyderabad",
    campus: "Punjagutta Healthcare Enclave",
    pincode: "500082",
    contactRelay: "1800-RAKTARA-401",
    helpline: "+91 40 4000 6401",
    email: "dispatch@telangana-transfusion.raktara.org",
    timing: "24/7 Transfusion Active",
    verified: true,
    accreditation: "NABH & State Council Certified",
    coldChainTemp: "3.0°C (Optimal)",
    coordinates: { lat: 17.4228, lng: 78.4526 },
    lastUpdated: "15 mins ago",
    components: ["PRBC", "SDP", "FFP", "CRYO"],
    stock: {
      "O+": 43, "O-": 6, "A+": 26, "A-": 4, "B+": 37, "B-": 4, "AB+": 12, "AB-": 2
    },
    componentStock: {
      "PRBC": 110,
      "SDP": 24,
      "FFP": 75,
      "CRYO": 32,
      "WB": 16
    }
  },
  {
    id: "bank-chn-01",
    name: "Tamil Nadu State Transfusion & Cellular Therapy Center",
    tier: "Level-1 Trauma Center",
    category: "Government Tertiary Care",
    state: "Tamil Nadu",
    district: "Chennai Metro",
    city: "Chennai",
    campus: "Central Hospital Boulevard, Park Town",
    pincode: "600003",
    contactRelay: "1800-RAKTARA-501",
    helpline: "+91 44 4000 5501",
    email: "cellular@tn-transfusion.raktara.org",
    timing: "24/7 Transfusion Active",
    verified: true,
    accreditation: "NABH Accredited",
    coldChainTemp: "2.7°C (Optimal)",
    coordinates: { lat: 13.0827, lng: 80.2707 },
    lastUpdated: "14 mins ago",
    components: ["PRBC", "SDP", "FFP", "CRYO", "WB"],
    stock: {
      "O+": 48, "O-": 8, "A+": 30, "A-": 5, "B+": 36, "B-": 4, "AB+": 12, "AB-": 3
    },
    componentStock: {
      "PRBC": 118,
      "SDP": 30,
      "FFP": 88,
      "CRYO": 36,
      "WB": 20
    }
  }
];
