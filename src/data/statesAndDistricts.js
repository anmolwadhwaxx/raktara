export const INDIAN_STATES_DISTRICTS = {
  "Delhi NCR": [
    "Central Delhi", "East Delhi", "New Delhi", "North Delhi", "South Delhi", "West Delhi", "Gurugram", "Noida"
  ],
  "Maharashtra": [
    "Mumbai Metro", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad", "Solapur", "Kolhapur"
  ],
  "Karnataka": [
    "Bengaluru Urban", "Bengaluru Rural", "Mysuru", "Mangaluru", "Hubballi-Dharwad", "Belagavi"
  ],
  "Uttar Pradesh": [
    "Lucknow", "Kanpur", "Varanasi", "Agra", "Prayagraj", "Ghaziabad", "Meerut"
  ],
  "Tamil Nadu": [
    "Chennai Metro", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli"
  ],
  "Gujarat": [
    "Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Bhavnagar"
  ],
  "West Bengal": [
    "Kolkata Metro", "Howrah", "North 24 Parganas", "South 24 Parganas", "Darjeeling"
  ],
  "Telangana": [
    "Hyderabad Metro", "Medchal", "Ranga Reddy", "Warangal", "Nizamabad"
  ],
  "Rajasthan": [
    "Jaipur", "Jodhpur", "Kota", "Bikaner", "Ajmer", "Udaipur"
  ],
  "Kerala": [
    "Thiruvananthapuram", "Kochi (Ernakulam)", "Kozhikode", "Thrissur", "Kollam"
  ],
  "Punjab": [
    "Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Mohali"
  ],
  "Madhya Pradesh": [
    "Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain"
  ]
};

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export const BLOOD_COMPONENTS = {
  "PRBC": {
    name: "Packed Red Blood Cells (PRBC)",
    short: "PRBC",
    temp: "2°C to 6°C",
    shelfLife: "42 Days",
    useCase: "Severe Anemia, Surgical Blood Loss, Trauma Resuscitation",
    icon: "Activity"
  },
  "SDP": {
    name: "Single Donor Platelets (SDP / Apheresis)",
    short: "Platelets",
    temp: "20°C to 24°C (Continuous Agitation)",
    shelfLife: "5 Days (Critical Shelf-Life)",
    useCase: "Dengue Hemorrhage, Chemotherapy, Thrombocytopenia",
    icon: "Clock"
  },
  "FFP": {
    name: "Fresh Frozen Plasma (FFP)",
    short: "Plasma",
    temp: "-18°C or colder",
    shelfLife: "365 Days",
    useCase: "Coagulation Factor Deficiency, Liver Failure, Massive Transfusion",
    icon: "Layers"
  },
  "CRYO": {
    name: "Cryoprecipitate",
    short: "Cryo",
    temp: "-18°C or colder",
    shelfLife: "365 Days",
    useCase: "Hemophilia A, Von Willebrand Disease, Hypofibrinogenemia",
    icon: "Shield"
  },
  "WB": {
    name: "Whole Blood (Unseparated)",
    short: "Whole Blood",
    temp: "2°C to 6°C",
    shelfLife: "35 Days",
    useCase: "Massive Acute Hemorrhage, Exchange Transfusions",
    icon: "Droplets"
  }
};
