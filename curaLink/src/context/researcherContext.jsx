import React, { createContext, useContext, useEffect, useState } from "react";
import API from "../api/api";

const ResearcherContext = createContext();

export const ResearcherProvider = ({ children }) => {
  const [researcher, setResearcher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResearcher = async () => {
      setLoading(true);
      try {
        // ✅ Try localStorage first
        const localData = JSON.parse(localStorage.getItem("researcherProfile"));
        const id = localData?.id;

        if (!id) {
          console.warn("No researcher ID found in localStorage.");
          setLoading(false);
          return;
        }

        // ✅ Fetch fresh data from backend
        const res = await API.get(`/researchers/${id}`);

        if (res.data.success) {
          setResearcher(res.data.data);
          // ✅ Update local storage with latest info
          localStorage.setItem(
            "researcherProfile",
            JSON.stringify(res.data.data)
          );
        } else {
          console.error("Failed to fetch researcher data:", res.data.message);
        }
      } catch (err) {
        console.error("Error fetching researcher:", err);
      } finally {
        setLoading(false);
        console.log("✅ Researcher data fetch complete");
      }
    };

    fetchResearcher();
  }, []);

  return (
    <ResearcherContext.Provider value={{ researcher, setResearcher, loading }}>
      {children}
    </ResearcherContext.Provider>
  );
};

// ✅ Custom hook
export const useResearcher = () => useContext(ResearcherContext);
