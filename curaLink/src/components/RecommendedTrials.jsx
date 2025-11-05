// import React, { useEffect, useState } from "react";
// // import { usePatient } from "../context/PatientContext";
// import { MapPin } from "lucide-react";
// import { usePatient } from "../context/patientContext";

// export default function RecommendedTrials() {
//   const { patient } = usePatient();
//   const [trials, setTrials] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!patient?.interests || patient.interests.length === 0) {
//       setLoading(false);
//       return;
//     }

//     const fetchRecommended = async () => {
//       try {
//         setLoading(true);

//         // Build query string from interests
//         const query = patient.interests.join("+");

//         const res = await fetch(
//           `https://clinicaltrials.gov/api/v2/studies?format=json&markupFormat=markdown&query.cond=${query}`
//         );

//         const data = await res.json();
//         console.log("trials data", data);
//         const simplified =
//           data.studies?.slice(0, 6).map((s, index) => {
//             const ps = s.protocolSection || {};
//             return {
//               id: ps.identificationModule?.nctId || index,
//               title:
//                 ps.identificationModule?.briefTitle ||
//                 ps.identificationModule?.officialTitle ||
//                 "Untitled Trial",
//               status: ps.statusModule?.overallStatus || "Status not available",
//               location:
//                 ps.contactsLocationsModule?.locations?.[0]?.facility ||
//                 "Location not available",
//               place:
//                 [
//                   ps.contactsLocationsModule?.locations?.[0]?.city,
//                   ps.contactsLocationsModule?.locations?.[0]?.country,
//                 ]
//                   .filter(Boolean)
//                   .join(", ") || "N/A",
//               summary:
//                 ps.descriptionModule?.briefSummary || "No summary provided",
//               phase:
//                 ps.designModule?.phases?.join(", ") ||
//                 "Phase info not available",
//               contactEmail:
//                 ps.contactsLocationsModule?.locations?.[0]?.email ||
//                 "contact@research.org",
//             };
//           }) || [];

//         setTrials(simplified);
//       } catch (error) {
//         console.error("Error fetching recommended trials:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRecommended();
//   }, [patient]);

//   const truncateText = (text, limit = 180) => {
//     if (!text) return "";
//     return text.length > limit ? text.slice(0, limit) + "..." : text;
//   };

//   if (loading)
//     return (
//       <div className="p-6 bg-white rounded-xl shadow text-gray-500 text-center">
//         Loading recommended clinical trials...
//       </div>
//     );

//   if (!trials.length)
//     return (
//       <div className="p-6 bg-white rounded-xl shadow text-gray-500 text-center">
//         No recommended trials found for your interests.
//       </div>
//     );

//   return (
//     <section className="bg-white p-6 rounded-xl shadow">
//       <h2 className="text-2xl font-bold mb-4">
//         Recommended Clinical Trials for you
//       </h2>

//       <div className="space-y-4">
//         {trials.map((trial) => (
//           <div
//             key={trial.id}
//             className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
//           >
//             <div className="flex items-center justify-between mb-2">
//               <h3 className="text-lg font-semibold text-gray-900">
//                 {trial.title}
//               </h3>
//               <span
//                 className={`text-sm font-medium px-2 py-1 rounded-full ${
//                   trial.status.toLowerCase().includes("recruiting")
//                     ? "bg-green-100 text-green-700"
//                     : "bg-gray-200 text-gray-700"
//                 }`}
//               >
//                 {trial.status}
//               </span>
//             </div>

//             <p className="text-sm text-gray-500 mb-2">
//               <MapPin className="inline w-4 h-4 mr-1 text-indigo-500" />
//               {trial.location} ({trial.place})
//             </p>

//             {/* ✅ Truncated summary */}
//             <p className="text-gray-700 mb-4">
//               {truncateText(trial.summary, 180)}
//             </p>

//             <p className="text-sm text-gray-500 mb-2">
//               <strong>Phase:</strong> {trial.phase}
//             </p>

//             <button
//               onClick={() =>
//                 (window.location.href = `mailto:${trial.contactEmail}`)
//               }
//               className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
//             >
//               Contact Trial Administrator
//             </button>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// import React, { useEffect, useState, useRef } from "react";
// import { MapPin, Loader2, AlertCircle } from "lucide-react";
// import { usePatient } from "../context/patientContext";

// export default function RecommendedTrials() {
//   const { patient, loading: patientLoading } = usePatient();
//   const [results, setResults] = useState([]); // Array of {interest, trials}
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const hasFetched = useRef(false); // ✅ Prevent re-fetches

//   const truncateText = (text, limit = 180) => {
//     if (!text) return "";
//     return text.length > limit ? text.slice(0, limit) + "..." : text;
//   };

//   // Fetch clinical trials for a single interest
//   const fetchTrialsForInterest = async (interest) => {
//     try {
//       const res = await fetch(
//         `https://clinicaltrials.gov/api/v2/studies?format=json&markupFormat=markdown&query.cond=${encodeURIComponent(
//           interest
//         )}`
//       );

//       if (!res.ok) throw new Error("Failed to fetch trials");

//       const data = await res.json();

//       const simplified =
//         data.studies?.slice(0, 2).map((s, index) => {
//           const ps = s.protocolSection || {};
//           return {
//             id: ps.identificationModule?.nctId || index,
//             title:
//               ps.identificationModule?.briefTitle ||
//               ps.identificationModule?.officialTitle ||
//               "Untitled Trial",
//             status: ps.statusModule?.overallStatus || "Status not available",
//             location:
//               ps.contactsLocationsModule?.locations?.[0]?.facility ||
//               "Location not available",
//             place:
//               [
//                 ps.contactsLocationsModule?.locations?.[0]?.city,
//                 ps.contactsLocationsModule?.locations?.[0]?.country,
//               ]
//                 .filter(Boolean)
//                 .join(", ") || "N/A",
//             summary:
//               ps.descriptionModule?.briefSummary || "No summary provided",
//             phase:
//               ps.designModule?.phases?.join(", ") || "Phase info not available",
//             contactEmail:
//               ps.contactsLocationsModule?.locations?.[0]?.email ||
//               "contact@research.org",
//           };
//         }) || [];

//       return simplified;
//     } catch (err) {
//       console.error("Error fetching trials for", interest, err);
//       return [];
//     }
//   };

//   useEffect(() => {
//     const fetchRecommendedTrials = async () => {
//       if (hasFetched.current || patientLoading || !patient?.interests?.length)
//         return;

//       hasFetched.current = true; // ✅ prevent refetch
//       setLoading(true);
//       setError("");
//       setResults([]);

//       try {
//         const allResults = [];

//         // Sequential fetch to avoid API overload
//         for (const interest of patient.interests) {
//           const trials = await fetchTrialsForInterest(interest);
//           if (trials.length) allResults.push({ interest, trials });
//         }

//         setResults(allResults);
//       } catch (err) {
//         console.error(err);
//         setError("Failed to load recommended clinical trials.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRecommendedTrials();
//   }, [patient, patientLoading]);

//   // --- UI ---
//   if (loading)
//     return (
//       <div className="p-6 bg-white rounded-xl shadow text-gray-500 text-center">
//         <Loader2 className="animate-spin inline mr-2" />
//         Loading recommended clinical trials...
//       </div>
//     );

//   if (error)
//     return (
//       <div className="p-6 bg-white rounded-xl shadow text-red-600 text-center flex justify-center items-center">
//         <AlertCircle className="w-5 h-5 mr-2" /> {error}
//       </div>
//     );

//   if (!results.length)
//     return (
//       <div className="p-6 bg-white rounded-xl shadow text-gray-500 text-center">
//         No recommended trials found for your interests.
//       </div>
//     );

//   return (
//     <section className="bg-white p-6 rounded-xl shadow">
//       <h2 className="text-2xl font-bold mb-6">
//         Recommended Clinical Trials for You
//       </h2>

//       {results.map(({ interest, trials }) => (
//         <div key={interest} className="mb-10">
//           <h3 className="text-lg font-medium text-indigo-700 mb-3">
//             {interest}
//           </h3>

//           <div className="space-y-4">
//             {trials.map((trial) => (
//               <div
//                 key={trial.id}
//                 className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
//               >
//                 <div className="flex items-center justify-between mb-2">
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     {trial.title}
//                   </h3>
//                   <span
//                     className={`text-sm font-medium px-2 py-1 rounded-full ${
//                       trial.status.toLowerCase().includes("recruiting")
//                         ? "bg-green-100 text-green-700"
//                         : "bg-gray-200 text-gray-700"
//                     }`}
//                   >
//                     {trial.status}
//                   </span>
//                 </div>

//                 <p className="text-sm text-gray-500 mb-2">
//                   <MapPin className="inline w-4 h-4 mr-1 text-indigo-500" />
//                   {trial.location} ({trial.place})
//                 </p>

//                 <p className="text-gray-700 mb-4">
//                   {truncateText(trial.summary, 180)}
//                 </p>

//                 <p className="text-sm text-gray-500 mb-2">
//                   <strong>Phase:</strong> {trial.phase}
//                 </p>

//                 <button
//                   onClick={() =>
//                     (window.location.href = `mailto:${trial.contactEmail}`)
//                   }
//                   className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
//                 >
//                   Contact Trial Administrator
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>
//       ))}
//     </section>
//   );
// }

import React, { useEffect, useState, useRef } from "react";
import { MapPin, Loader2, AlertCircle } from "lucide-react";
import { usePatient } from "../context/patientContext";
import { useResearcher } from "../context/researcherContext";

export default function RecommendedTrials({ mode = "auto" }) {
  // mode = "auto" | "patient" | "researcher"
  const patientCtx = usePatient?.() || {};
  const researcherCtx = useResearcher?.() || {};

  // Decide context dynamically
  const context =
    mode === "patient"
      ? patientCtx
      : mode === "researcher"
      ? researcherCtx
      : patientCtx?.patient
      ? patientCtx
      : researcherCtx;

  const { patient, researcher, loading: ctxLoading } = context;

  const profile = patient || researcher;
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const hasFetched = useRef(false);

  const truncateText = (text, limit = 180) =>
    text && text.length > limit ? text.slice(0, limit) + "..." : text || "";

  const fetchTrialsForInterest = async (interest) => {
    try {
      const res = await fetch(
        `https://clinicaltrials.gov/api/v2/studies?format=json&markupFormat=markdown&query.cond=${encodeURIComponent(
          interest
        )}`
      );
      if (!res.ok) throw new Error("Failed to fetch trials");
      const data = await res.json();

      return (
        data.studies?.slice(0, 2).map((s, index) => {
          const ps = s.protocolSection || {};
          return {
            id: ps.identificationModule?.nctId || index,
            title:
              ps.identificationModule?.briefTitle ||
              ps.identificationModule?.officialTitle ||
              "Untitled Trial",
            status: ps.statusModule?.overallStatus || "Unknown",
            location:
              ps.contactsLocationsModule?.locations?.[0]?.facility ||
              "Location not available",
            place:
              [
                ps.contactsLocationsModule?.locations?.[0]?.city,
                ps.contactsLocationsModule?.locations?.[0]?.country,
              ]
                .filter(Boolean)
                .join(", ") || "N/A",
            summary:
              ps.descriptionModule?.briefSummary || "No summary provided",
            phase:
              ps.designModule?.phases?.join(", ") || "Phase info not available",
            contactEmail:
              ps.contactsLocationsModule?.locations?.[0]?.email ||
              "contact@research.org",
          };
        }) || []
      );
    } catch (err) {
      console.error("Error fetching trials for", interest, err);
      return [];
    }
  };

  useEffect(() => {
    const fetchRecommendedTrials = async () => {
      if (hasFetched.current || ctxLoading || !profile?.interests?.length)
        return;

      hasFetched.current = true;
      setLoading(true);
      setError("");
      setResults([]);

      try {
        const allResults = [];
        for (const interest of profile.interests) {
          const trials = await fetchTrialsForInterest(interest);
          if (trials.length) allResults.push({ interest, trials });
        }
        setResults(allResults);
      } catch (err) {
        console.error(err);
        setError("Failed to load recommended clinical trials.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendedTrials();
  }, [profile, ctxLoading]);

  // --- UI ---

  if (loading)
    return (
      <div className="p-6 bg-white rounded-xl shadow text-gray-500 text-center">
        <Loader2 className="animate-spin inline mr-2" />
        Loading recommended clinical trials...
      </div>
    );

  if (error)
    return (
      <div className="p-6 bg-white rounded-xl shadow text-red-600 text-center flex justify-center items-center">
        <AlertCircle className="w-5 h-5 mr-2" /> {error}
      </div>
    );

  if (!results.length)
    return (
      <div className="p-6 bg-white rounded-xl shadow text-gray-500 text-center">
        No recommended trials found for your interests.
      </div>
    );

  return (
    <section className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-6">
        Recommended Clinical Trials for You
      </h2>

      {results.map(({ interest, trials }) => (
        <div key={interest} className="mb-10">
          <h3 className="text-lg font-medium text-indigo-700 mb-3">
            {interest}
          </h3>

          <div className="space-y-4">
            {trials.map((trial) => (
              <div
                key={trial.id}
                className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 flex-1 mr-2">
                    {trial.title}
                  </h3>
                  <span
                    className={`text-sm font-medium px-2 py-1 rounded-full ${
                      trial.status.toLowerCase().includes("recruiting")
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {trial.status}
                  </span>
                </div>

                <p className="text-sm text-gray-500 mb-2">
                  <MapPin className="inline w-4 h-4 mr-1 text-indigo-500" />
                  {trial.location} ({trial.place})
                </p>

                <p className="text-gray-700 mb-4">
                  {truncateText(trial.summary, 180)}
                </p>

                <p className="text-sm text-gray-500 mb-2">
                  <strong>Phase:</strong> {trial.phase}
                </p>

                <button
                  onClick={() =>
                    (window.location.href = `mailto:${trial.contactEmail}`)
                  }
                  className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  Contact Trial Administrator
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
