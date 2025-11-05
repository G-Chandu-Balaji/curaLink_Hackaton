import React, { createContext, useContext, useEffect, useState } from "react";
import API from "../api/api";

const PatientContext = createContext();

export const PatientProvider = ({ children }) => {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatient = async () => {
      setLoading(true);
      try {
        // ✅ Get only ID from localStorage
        const localData = JSON.parse(localStorage.getItem("patientProfile"));
        const id = localData?.id;

        if (!id) {
          console.warn("No patient ID found in localStorage.");
          setLoading(false);
          return;
        }

        // ✅ Fetch fresh data from backend
        const res = await API.get(`/patients/${id}`);

        if (res.data.success) {
          setPatient(res.data.data);
          // Optional: update stored profile with fresh data
          localStorage.setItem("patientProfile", JSON.stringify(res.data.data));
        } else {
          console.error("Failed to fetch patient data:", res.data.message);
        }
      } catch (err) {
        console.error("Error fetching patient:", err);
      } finally {
        setLoading(false);
        console.log("✅ Patient data fetch complete");
      }
    };

    fetchPatient();
  }, []);

  return (
    <PatientContext.Provider value={{ patient, setPatient, loading }}>
      {children}
    </PatientContext.Provider>
  );
};

// Custom hook
export const usePatient = () => useContext(PatientContext);
