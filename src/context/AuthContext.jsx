import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_BLOOD_BANKS } from '../data/mockBloodBanks';
import { INITIAL_CAMPS } from '../data/mockCamps';

const AuthContext = createContext();

export const DUMMY_CREDENTIALS = {
  donor: {
    email: "donor@raktara.org",
    phone: "9876543210",
    password: "donor123",
    otp: "123456",
    role: "donor",
    name: "K. Raman",
    displayName: "K. Raman (Verified Lifesaver)",
    bloodGroup: "O+",
    donorId: "RAKTARA-PASSPORT-8492",
    city: "New Delhi",
    district: "South Delhi",
    state: "Delhi NCR",
    lastDonated: "14 Aug 2026",
    nextEligibleDays: 0,
    totalDonations: 6,
    unitsSaved: 18,
    badge: "Gold Humanitarian Lifesaver",
    availability: "Active Responder",
    searchRadius: "25 km"
  },
  bank: {
    email: "admin@apex.raktara.org",
    password: "bank123",
    role: "bank",
    bankId: "bank-del-01",
    name: "Apex Regional Trauma & Transfusion Institute",
    coordinatorTitle: "Chief Medical Officer - Transfusion Medicine",
    city: "New Delhi",
    state: "Delhi NCR",
    tier: "Level-1 Trauma Center",
    phone: "1800-RAKTARA-101",
    licenseNo: "DL-TRANS-2022-0481"
  },
  coordinator: {
    email: "coordinator@drives.raktara.org",
    password: "camp123",
    role: "coordinator",
    name: "National Lifeline Outreach Network",
    coordinatorTitle: "Regional Drive Director",
    phone: "1800-RAKTARA-DRIVE",
    state: "Delhi NCR",
    drivesOrganized: 28
  }
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('raktara_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [bloodBanks, setBloodBanks] = useState(() => {
    try {
      const saved = localStorage.getItem('raktara_banks');
      return saved ? JSON.parse(saved) : INITIAL_BLOOD_BANKS;
    } catch {
      return INITIAL_BLOOD_BANKS;
    }
  });

  const [camps, setCamps] = useState(() => {
    try {
      const saved = localStorage.getItem('raktara_camps');
      return saved ? JSON.parse(saved) : INITIAL_CAMPS;
    } catch {
      return INITIAL_CAMPS;
    }
  });

  const [emergencyRequests, setEmergencyRequests] = useState(() => {
    try {
      const saved = localStorage.getItem('raktara_requests');
      return saved ? JSON.parse(saved) : [
        {
          id: "REQ-9401",
          trackingCode: "RAKTARA-EMG-9401",
          patientIdentifier: "Patient Case #9401 (Severe Trauma / Pelvic Fracture)",
          bloodGroup: "O-",
          component: "Packed Red Blood Cells (PRBC)",
          units: 3,
          hospital: "Apex Regional Trauma Center, ICU Emergency Bay 2",
          city: "New Delhi",
          state: "Delhi NCR",
          urgency: "Stat Priority (< 2 Hours)",
          stage: 3, // 1: Triage Logged, 2: Center Allocated, 3: Donors Mobilized, 4: Cold-Chain Transit, 5: Delivered
          status: "Donors Mobilized & Transit Scheduled",
          timestamp: "18 mins ago",
          respondedDonors: 4,
          transitTemp: "3.1°C (Monitored)"
        },
        {
          id: "REQ-9402",
          trackingCode: "RAKTARA-EMG-9402",
          patientIdentifier: "Patient Case #9402 (Platelet Count < 15,000 / Dengue Shock)",
          bloodGroup: "B+",
          component: "Single Donor Platelets (SDP)",
          units: 2,
          hospital: "Coastal Medical Sciences, Pediatric ICU",
          city: "Mumbai",
          state: "Maharashtra",
          urgency: "Urgent (< 6 Hours)",
          stage: 4,
          status: "Cold-Chain Transit En Route",
          timestamp: "45 mins ago",
          respondedDonors: 6,
          transitTemp: "22.0°C (Agitated)"
        }
      ];
    } catch {
      return [];
    }
  });

  const [bookedSlots, setBookedSlots] = useState(() => {
    try {
      const saved = localStorage.getItem('raktara_slots');
      return saved ? JSON.parse(saved) : [
        {
          driveId: "drive-del-01",
          driveTitle: "National Capital Voluntary Lifeline Blood Drive",
          slotTime: "10:00 AM - 10:30 AM",
          date: "Sun, Nov 22, 2026",
          passId: "PASS-RAKTARA-2291",
          venue: "Civic Pavilion, Gate No. 2, New Delhi"
        }
      ];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('raktara_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('raktara_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('raktara_banks', JSON.stringify(bloodBanks));
  }, [bloodBanks]);

  useEffect(() => {
    localStorage.setItem('raktara_camps', JSON.stringify(camps));
  }, [camps]);

  useEffect(() => {
    localStorage.setItem('raktara_requests', JSON.stringify(emergencyRequests));
  }, [emergencyRequests]);

  useEffect(() => {
    localStorage.setItem('raktara_slots', JSON.stringify(bookedSlots));
  }, [bookedSlots]);

  const loginWithCredentials = (identity, password, roleHint = 'donor') => {
    if ((identity === DUMMY_CREDENTIALS.donor.email || identity === DUMMY_CREDENTIALS.donor.phone) && password === DUMMY_CREDENTIALS.donor.password) {
      setCurrentUser(DUMMY_CREDENTIALS.donor);
      return { success: true, user: DUMMY_CREDENTIALS.donor };
    }
    if (identity === DUMMY_CREDENTIALS.bank.email && password === DUMMY_CREDENTIALS.bank.password) {
      setCurrentUser(DUMMY_CREDENTIALS.bank);
      return { success: true, user: DUMMY_CREDENTIALS.bank };
    }
    if (identity === DUMMY_CREDENTIALS.coordinator.email && password === DUMMY_CREDENTIALS.coordinator.password) {
      setCurrentUser(DUMMY_CREDENTIALS.coordinator);
      return { success: true, user: DUMMY_CREDENTIALS.coordinator };
    }

    if (roleHint === 'bank') {
      const bankUser = {
        ...DUMMY_CREDENTIALS.bank,
        email: identity,
        name: identity.split('@')[0].toUpperCase() + " Healthcare Center"
      };
      setCurrentUser(bankUser);
      return { success: true, user: bankUser };
    }

    const testUser = {
      ...DUMMY_CREDENTIALS.donor,
      email: identity.includes('@') ? identity : `${identity}@raktara.org`,
      name: identity.split('@')[0] || "Voluntary Donor"
    };
    setCurrentUser(testUser);
    return { success: true, user: testUser };
  };

  const quickLogin = (role) => {
    const cred = DUMMY_CREDENTIALS[role] || DUMMY_CREDENTIALS.donor;
    setCurrentUser(cred);
    return cred;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateBankStock = (bankId, bloodGroup, count, componentKey = null) => {
    setBloodBanks(prev => prev.map(bank => {
      if (bank.id === bankId) {
        const nextVal = Math.max(0, parseInt(count, 10) || 0);
        let updatedComponentStock = bank.componentStock;
        if (componentKey && bank.componentStock && bank.componentStock[componentKey]) {
          updatedComponentStock = {
            ...bank.componentStock,
            [componentKey]: {
              ...bank.componentStock[componentKey],
              [bloodGroup]: nextVal
            }
          };
        }
        return {
          ...bank,
          stock: {
            ...bank.stock,
            [bloodGroup]: nextVal
          },
          ...(updatedComponentStock ? { componentStock: updatedComponentStock } : {}),
          lastUpdated: "Just now"
        };
      }
      return bank;
    }));
  };

  const addEmergencyRequest = (reqData) => {
    const trackingCode = `RAKTARA-EMG-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReq = {
      id: `REQ-${Date.now().toString().slice(-4)}`,
      trackingCode,
      timestamp: "Just now",
      stage: 1,
      status: "Triage Requisition Logged",
      respondedDonors: 1,
      transitTemp: "2.8°C (Monitored)",
      ...reqData
    };
    setEmergencyRequests(prev => [newReq, ...prev]);
    return newReq;
  };

  const advanceRequestStage = (reqId) => {
    setEmergencyRequests(prev => prev.map(req => {
      if (req.id === reqId) {
        const nextStage = Math.min(5, (req.stage || 1) + 1);
        const stageDescriptions = {
          1: "Triage Requisition Logged",
          2: "Accredited Center Allocated",
          3: "Certified Voluntary Donors Alerted",
          4: "Cold-Chain Transit En Route",
          5: "Transfusion Delivered to ICU"
        };
        return {
          ...req,
          stage: nextStage,
          status: stageDescriptions[nextStage]
        };
      }
      return req;
    }));
  };

  const bookSlotForDrive = (drive, slotTime) => {
    const passId = `PASS-RAKTARA-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking = {
      driveId: drive.id,
      driveTitle: drive.title,
      slotTime,
      date: drive.date,
      passId,
      venue: `${drive.venue}, ${drive.city}`
    };
    setBookedSlots(prev => [newBooking, ...prev]);
    return newBooking;
  };

  const cancelBookedSlot = (passId) => {
    setBookedSlots(prev => prev.filter(s => s.passId !== passId));
  };

  const addNewCamp = (campData) => {
    const newCamp = {
      id: `drive-custom-${Date.now().toString().slice(-4)}`,
      status: "Upcoming",
      registeredDonors: 1,
      slots: [
        { id: "s1", time: "10:00 AM - 10:30 AM", capacity: 20, booked: 1 },
        { id: "s2", time: "10:30 AM - 11:00 AM", capacity: 20, booked: 0 },
        { id: "s3", time: "11:00 AM - 11:30 AM", capacity: 20, booked: 0 }
      ],
      ...campData
    };
    setCamps(prev => [newCamp, ...prev]);
    return newCamp;
  };

  const addNewBloodBank = (bankData) => {
    const newBank = {
      id: `bank-custom-${Date.now().toString().slice(-4)}`,
      verified: true,
      tier: "Accredited Transfusion Center",
      coldChainTemp: "2.6°C (Optimal)",
      lastUpdated: "Just onboarded",
      ...bankData
    };
    setBloodBanks(prev => [newBank, ...prev]);
    return newBank;
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      setCurrentUser,
      loginWithCredentials,
      quickLogin,
      logout,
      bloodBanks,
      updateBankStock,
      addNewBloodBank,
      camps,
      addNewCamp,
      emergencyRequests,
      addEmergencyRequest,
      advanceRequestStage,
      bookedSlots,
      bookSlotForDrive,
      cancelBookedSlot,
      DUMMY_CREDENTIALS
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
