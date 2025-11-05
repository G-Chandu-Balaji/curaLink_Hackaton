// // src/components/Dashboard/Experts.jsx
// import { useEffect, useState } from "react";
// import { Search, UserPlus, Calendar, CheckCircle } from "lucide-react";

// export default function Experts() {
//   const [experts, setExperts] = useState([]);
//   const [filteredExperts, setFilteredExperts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [selectedCondition, setSelectedCondition] = useState("All");
//   const [followed, setFollowed] = useState([]);
//   const [requested, setRequested] = useState([]);
//   const [profile, setProfile] = useState(null);

//   useEffect(() => {
//     const stored = localStorage.getItem("patientProfile");
//     if (stored) setProfile(JSON.parse(stored));

//     // Mock expert data
//     const mockExperts = [
//       {
//         id: 1,
//         name: "Dr. Asha Reddy",
//         specialty: "Neuro-Oncology",
//         conditions: ["Glioma", "Brain Tumor"],
//         institution: "AIIMS, Delhi",
//         interests: ["Immunotherapy", "Neurogenomics"],
//         active: true,
//       },
//       {
//         id: 2,
//         name: "Dr. Rohan Mehta",
//         specialty: "Cardiology",
//         conditions: ["Heart Disease", "Hypertension"],
//         institution: "Fortis Hospital, Mumbai",
//         interests: ["Stem Cell Research", "Heart Regeneration"],
//         active: false,
//       },
//       {
//         id: 3,
//         name: "Dr. Priya Sharma",
//         specialty: "Oncology",
//         conditions: ["Lung Cancer", "Breast Cancer"],
//         institution: "Tata Memorial, Mumbai",
//         interests: ["Targeted Therapy", "Clinical Trials"],
//         active: true,
//       },
//       {
//         id: 4,
//         name: "Dr. Sanjay Rao",
//         specialty: "Neurology",
//         conditions: ["Glioma", "Alzheimer’s"],
//         institution: "Apollo Hospitals, Chennai",
//         interests: ["AI Diagnostics", "Neural Networks"],
//         active: true,
//       },
//     ];

//     setExperts(mockExperts);
//     setFilteredExperts(mockExperts);
//   }, []);

//   // 🔍 Filter by search or condition
//   useEffect(() => {
//     let filtered = experts;

//     if (selectedCondition !== "All") {
//       filtered = filtered.filter((exp) =>
//         exp.conditions.includes(selectedCondition)
//       );
//     }

//     if (search) {
//       filtered = filtered.filter(
//         (exp) =>
//           exp.name.toLowerCase().includes(search.toLowerCase()) ||
//           exp.specialty.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     setFilteredExperts(filtered);
//   }, [search, selectedCondition, experts]);

//   const toggleFollow = (id) => {
//     setFollowed((prev) =>
//       prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
//     );
//   };

//   const requestMeeting = (expert) => {
//     if (expert.active) {
//       setRequested((prev) => [...prev, expert.id]);
//       alert(`Meeting requested with ${expert.name}`);
//     } else {
//       alert(
//         `${expert.name} is not active on the platform. A manual request has been sent to the admin.`
//       );
//     }
//   };

//   const conditionsList = profile?.conditions?.length
//     ? ["All", ...profile.conditions]
//     : ["All", "Glioma", "Heart Disease", "Lung Cancer"];

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4 text-gray-900">Health Experts</h1>
//       <p className="text-gray-600 mb-6">
//         Connect with specialists based on your health conditions and interests.
//       </p>

//       {/* 🔍 Search & Filters */}
//       <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
//         <div className="relative flex-1">
//           <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
//           <input
//             type="text"
//             placeholder="Search experts by name or specialty..."
//             className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-indigo-500"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>

//         <select
//           className="border border-gray-300 rounded-lg px-3 py-2 w-full md:w-48 focus:ring-2 focus:ring-indigo-500"
//           value={selectedCondition}
//           onChange={(e) => setSelectedCondition(e.target.value)}
//         >
//           {conditionsList.map((cond) => (
//             <option key={cond} value={cond}>
//               {cond}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* 🩺 Expert Cards */}
//       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {filteredExperts.map((expert) => (
//           <div
//             key={expert.id}
//             className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
//           >
//             <div className="flex items-center justify-between mb-4">
//               <h2 className="text-lg font-semibold text-gray-900">
//                 {expert.name}
//               </h2>
//               {expert.active ? (
//                 <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded-full flex items-center gap-1">
//                   <CheckCircle className="w-3 h-3" /> Active
//                 </span>
//               ) : (
//                 <span className="text-xs px-2 py-1 bg-gray-100 text-gray-500 rounded-full">
//                   Offline
//                 </span>
//               )}
//             </div>

//             <p className="text-sm text-gray-600 mb-2">
//               🩺 <strong>Specialty:</strong> {expert.specialty}
//             </p>
//             <p className="text-sm text-gray-600 mb-2">
//               🧠 <strong>Conditions:</strong> {expert.conditions.join(", ")}
//             </p>
//             <p className="text-sm text-gray-600 mb-2">
//               🏥 <strong>Institution:</strong> {expert.institution}
//             </p>
//             <p className="text-sm text-gray-600 mb-4">
//               🔬 <strong>Interests:</strong> {expert.interests.join(", ")}
//             </p>

//             {/* Buttons */}
//             <div className="flex gap-3">
//               <button
//                 onClick={() => toggleFollow(expert.id)}
//                 className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border ${
//                   followed.includes(expert.id)
//                     ? "bg-indigo-50 border-indigo-300 text-indigo-600"
//                     : "border-gray-300 text-gray-700 hover:bg-gray-100"
//                 }`}
//               >
//                 <UserPlus className="w-4 h-4" />
//                 {followed.includes(expert.id) ? "Following" : "Follow"}
//               </button>

//               <button
//                 onClick={() => requestMeeting(expert)}
//                 disabled={requested.includes(expert.id)}
//                 className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg ${
//                   requested.includes(expert.id)
//                     ? "bg-gray-100 text-gray-500 cursor-not-allowed"
//                     : "bg-indigo-600 text-white hover:bg-indigo-700"
//                 }`}
//               >
//                 <Calendar className="w-4 h-4" />
//                 {requested.includes(expert.id)
//                   ? "Requested"
//                   : "Request Meeting"}
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {filteredExperts.length === 0 && (
//         <p className="text-gray-500 text-center mt-10">
//           No experts found matching your criteria.
//         </p>
//       )}
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { Search, UserPlus, Calendar, CheckCircle } from "lucide-react";
// import { usePatient } from "../../context/patientContext";

// export default function PatientCollaboration() {
//   const { patient } = usePatient();
//   const [collaborators, setCollaborators] = useState([]);
//   const [filtered, setFiltered] = useState([]);
//   const [search, setSearch] = useState("");
//   const [followed, setFollowed] = useState([]);
//   const [requested, setRequested] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // ✅ Fetch researchers from ORCID based on patient interests
//   useEffect(() => {
//     const fetchResearchers = async () => {
//       if (!patient?.interests?.length) return;

//       setLoading(true);
//       const results = [];

//       for (const interest of patient.interests) {
//         try {
//           const res = await fetch(
//             `https://pub.orcid.org/v3.0/search/?q=keyword:${encodeURIComponent(
//               interest
//             )}`,
//             { headers: { Accept: "application/json" } }
//           );
//           const data = await res.json();
//           const ids = data?.result
//             ?.slice(0, 2)
//             .map((r) => r["orcid-identifier"]?.path)
//             .filter(Boolean);

//           for (const id of ids || []) {
//             const profileRes = await fetch(`https://pub.orcid.org/v3.0/${id}`, {
//               headers: { Accept: "application/json" },
//             });
//             const profileData = await profileRes.json();

//             const nameObj = profileData?.person?.name || {};
//             const givenName = nameObj["given-names"]?.value || "";
//             const familyName = nameObj["family-name"]?.value || "";
//             const fullName = `${givenName} ${familyName}`.trim();

//             const keywords =
//               profileData?.person?.keywords?.keyword
//                 ?.map((k) => k.content)
//                 ?.filter(Boolean) || [];

//             const institution =
//               profileData?.employments?.employment -
//                 summary?.[0]?.organization?.name || "Institution not listed";

//             results.push({
//               id,
//               name: fullName || `Researcher ${id}`,
//               interests: keywords.length
//                 ? keywords
//                 : [interest, "Medical Research"],
//               institution,
//               specialty: interest,
//               active: Math.random() > 0.3, // mock active status
//             });
//           }
//         } catch (err) {
//           console.error("❌ ORCID fetch error:", err);
//         }
//       }

//       setCollaborators(results);
//       setFiltered(results);
//       setLoading(false);
//     };

//     fetchResearchers();
//   }, [patient]);

//   // 🔍 Search Filter
//   useEffect(() => {
//     let filteredData = collaborators;
//     if (search) {
//       filteredData = collaborators.filter(
//         (r) =>
//           r.name.toLowerCase().includes(search.toLowerCase()) ||
//           r.interests.some((i) =>
//             i.toLowerCase().includes(search.toLowerCase())
//           )
//       );
//     }
//     setFiltered(filteredData);
//   }, [search, collaborators]);

//   const toggleFollow = (id) => {
//     setFollowed((prev) =>
//       prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
//     );
//   };

//   const requestMeeting = (researcher) => {
//     if (researcher.active) {
//       setRequested((prev) => [...prev, researcher.id]);
//       alert(`Meeting requested with ${researcher.name}`);
//     } else {
//       alert(
//         `${researcher.name} is currently offline. A message has been sent.`
//       );
//     }
//   };

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4 text-gray-900">
//         Recommended Researchers
//       </h1>
//       <p className="text-gray-600 mb-6">
//         Based on your health interests, here are researchers you can collaborate
//         or consult with.
//       </p>

//       {/* 🔍 Search Input */}
//       <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
//         <div className="relative flex-1">
//           <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
//           <input
//             type="text"
//             placeholder="Search researchers by name or interest..."
//             className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-indigo-500"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>
//       </div>

//       {/* Loading State */}
//       {loading && (
//         <p className="text-center text-gray-500 mt-10">
//           Fetching researchers...
//         </p>
//       )}

//       {/* Researcher Cards */}
//       {!loading && filtered.length > 0 && (
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filtered.map((r) => (
//             <div
//               key={r.id}
//               className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
//             >
//               <div className="flex items-center justify-between mb-4">
//                 <h2 className="text-lg font-semibold text-gray-900">
//                   {r.name}
//                 </h2>
//                 {r.active ? (
//                   <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded-full flex items-center gap-1">
//                     <CheckCircle className="w-3 h-3" /> Active
//                   </span>
//                 ) : (
//                   <span className="text-xs px-2 py-1 bg-gray-100 text-gray-500 rounded-full">
//                     Offline
//                   </span>
//                 )}
//               </div>

//               <p className="text-sm text-gray-600 mb-2">
//                 🧬 <strong>Specialty:</strong> {r.specialty}
//               </p>
//               <p className="text-sm text-gray-600 mb-2">
//                 🏛 <strong>Institution:</strong> {r.institution}
//               </p>
//               <p className="text-sm text-gray-600 mb-4">
//                 🔬 <strong>Interests:</strong> {r.interests.join(", ")}
//               </p>

//               <div className="flex gap-3">
//                 <button
//                   onClick={() => toggleFollow(r.id)}
//                   className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border ${
//                     followed.includes(r.id)
//                       ? "bg-indigo-50 border-indigo-300 text-indigo-600"
//                       : "border-gray-300 text-gray-700 hover:bg-gray-100"
//                   }`}
//                 >
//                   <UserPlus className="w-4 h-4" />
//                   {followed.includes(r.id) ? "Following" : "Follow"}
//                 </button>

//                 <button
//                   onClick={() => requestMeeting(r)}
//                   disabled={requested.includes(r.id)}
//                   className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg ${
//                     requested.includes(r.id)
//                       ? "bg-gray-100 text-gray-500 cursor-not-allowed"
//                       : "bg-indigo-600 text-white hover:bg-indigo-700"
//                   }`}
//                 >
//                   <Calendar className="w-4 h-4" />
//                   {requested.includes(r.id) ? "Requested" : "Request Meeting"}
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {!loading && filtered.length === 0 && (
//         <p className="text-gray-500 text-center mt-10">
//           No researchers found for your interests.
//         </p>
//       )}
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { Search, UserPlus, CheckCircle } from "lucide-react";
// import { usePatient } from "../../context/patientContext";

// const extractResearcherInfo = (orcidData) => {
//   if (!orcidData || !orcidData.person) return null;

//   const nameObj = orcidData.person.name || {};
//   const givenName = nameObj["given-names"]?.value || "";
//   const familyName = nameObj["family-name"]?.value || "";
//   const fullName = `${givenName} ${familyName}`.trim();

//   const interests =
//     orcidData.person.keywords?.keyword?.map((k) => k.content).filter(Boolean) ||
//     [];

//   const institutions =
//     orcidData.person["employments"]?.employmentSummary
//       ?.map((e) => e.organization?.name)
//       .filter(Boolean) || [];

//   const locations =
//     orcidData.person.addresses?.address
//       ?.map((a) => a.country?.value)
//       .filter(Boolean) || [];

//   return {
//     name: fullName || "Unknown Researcher",
//     interests,
//     institution: institutions[0] || "Not specified",
//     location: locations.join(", ") || "Not specified",
//   };
// };

// export default function HealthExperts() {
//   const { patient } = usePatient();
//   const [search, setSearch] = useState("");
//   const [experts, setExperts] = useState([]);
//   const [filteredExperts, setFilteredExperts] = useState([]);
//   const [followed, setFollowed] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // ✅ Fetch experts from ORCID based on patient interests
//   useEffect(() => {
//     const fetchExperts = async () => {
//       if (!patient?.interests || patient.interests.length === 0) return;

//       setLoading(true);
//       const found = [];

//       for (const interest of patient.interests) {
//         try {
//           const searchRes = await fetch(
//             `https://pub.orcid.org/v3.0/search/?q=keyword:${encodeURIComponent(
//               interest
//             )}`,
//             { headers: { Accept: "application/json" } }
//           );
//           const searchData = await searchRes.json();

//           const ids = searchData?.result
//             ?.slice(0, 3)
//             .map((r) => r["orcid-identifier"]?.path)
//             .filter(Boolean);

//           for (const id of ids || []) {
//             const profileRes = await fetch(`https://pub.orcid.org/v3.0/${id}`, {
//               headers: { Accept: "application/json" },
//             });
//             const profileData = await profileRes.json();
//             const info = extractResearcherInfo(profileData);
//             if (info) found.push(info);
//           }
//         } catch (err) {
//           console.error("Error fetching experts:", err);
//         }
//       }

//       setExperts(found);
//       setFilteredExperts(found);
//       setLoading(false);
//     };

//     fetchExperts();
//   }, [patient]);

//   // 🔍 Search filter
//   useEffect(() => {
//     if (!search.trim()) {
//       setFilteredExperts(experts);
//       return;
//     }

//     const filtered = experts.filter(
//       (exp) =>
//         exp.name.toLowerCase().includes(search.toLowerCase()) ||
//         exp.institution.toLowerCase().includes(search.toLowerCase()) ||
//         exp.interests.some((i) =>
//           i.toLowerCase().includes(search.toLowerCase())
//         )
//     );

//     setFilteredExperts(filtered);
//   }, [search, experts]);

//   const toggleFollow = (name) => {
//     setFollowed((prev) =>
//       prev.includes(name) ? prev.filter((f) => f !== name) : [...prev, name]
//     );
//   };

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4 text-gray-900">Health Experts</h1>
//       <p className="text-gray-600 mb-6">
//         Discover global researchers and medical experts aligned with your health
//         interests.
//       </p>

//       {/* 🔍 Search Bar */}
//       <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
//         <div className="relative flex-1">
//           <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
//           <input
//             type="text"
//             placeholder="Search experts by name, institution, or interest..."
//             className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-indigo-500"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>
//       </div>

//       {/* 🧑‍⚕️ Experts List */}
//       {loading ? (
//         <p className="text-gray-500 text-center mt-10">
//           Fetching health experts...
//         </p>
//       ) : filteredExperts.length > 0 ? (
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredExperts.map((expert, index) => (
//             <div
//               key={index}
//               className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
//             >
//               <div className="flex items-center justify-between mb-4">
//                 <h2 className="text-lg font-semibold text-gray-900">
//                   {expert.name}
//                 </h2>
//                 <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded-full flex items-center gap-1">
//                   <CheckCircle className="w-3 h-3" /> Verified
//                 </span>
//               </div>

//               <p className="text-sm text-gray-600 mb-2">
//                 🏥 <strong>Institution:</strong> {expert.institution}
//               </p>
//               <p className="text-sm text-gray-600 mb-2">
//                 🌍 <strong>Location:</strong> {expert.location}
//               </p>
//               <p className="text-sm text-gray-600 mb-4">
//                 🔬 <strong>Interests:</strong>{" "}
//                 {expert.interests.length > 0
//                   ? expert.interests.slice(0, 4).join(", ")
//                   : "No interests listed"}
//               </p>

//               <button
//                 onClick={() => toggleFollow(expert.name)}
//                 className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border ${
//                   followed.includes(expert.name)
//                     ? "bg-indigo-50 border-indigo-300 text-indigo-600"
//                     : "border-gray-300 text-gray-700 hover:bg-gray-100"
//                 }`}
//               >
//                 <UserPlus className="w-4 h-4" />
//                 {followed.includes(expert.name) ? "Following" : "Follow"}
//               </button>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <p className="text-gray-500 text-center mt-10">
//           No experts found for your interests.
//         </p>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { Search, UserPlus, CheckCircle, Calendar } from "lucide-react";
import { usePatient } from "../../context/patientContext";

const extractResearcherInfo = (orcidData) => {
  if (!orcidData || !orcidData.person) return null;

  const nameObj = orcidData.person.name || {};
  const givenName = nameObj["given-names"]?.value || "";
  const familyName = nameObj["family-name"]?.value || "";
  const fullName = `${givenName} ${familyName}`.trim();

  const interests =
    orcidData.person.keywords?.keyword?.map((k) => k.content).filter(Boolean) ||
    [];

  const locations =
    orcidData.person.addresses?.address
      ?.map((a) => a.country?.value)
      .filter(Boolean) || [];

  return {
    name: fullName || "Unknown Researcher",
    interests,
    location: locations.join(", ") || "Not specified",
  };
};

export default function HealthExperts() {
  const { patient } = usePatient();
  const [search, setSearch] = useState("");
  const [experts, setExperts] = useState([]);
  const [filteredExperts, setFilteredExperts] = useState([]);
  const [followed, setFollowed] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch experts from ORCID based on patient interests
  useEffect(() => {
    const fetchExperts = async () => {
      if (!patient?.interests || patient.interests.length === 0) return;

      setLoading(true);
      const found = [];

      for (const interest of patient.interests) {
        try {
          const searchRes = await fetch(
            `https://pub.orcid.org/v3.0/search/?q=keyword:${encodeURIComponent(
              interest
            )}`,
            { headers: { Accept: "application/json" } }
          );
          const searchData = await searchRes.json();

          const ids = searchData?.result
            ?.slice(0, 3)
            .map((r) => r["orcid-identifier"]?.path)
            .filter(Boolean);

          for (const id of ids || []) {
            const profileRes = await fetch(`https://pub.orcid.org/v3.0/${id}`, {
              headers: { Accept: "application/json" },
            });
            const profileData = await profileRes.json();
            const info = extractResearcherInfo(profileData);
            if (info) found.push(info);
          }
        } catch (err) {
          console.error("Error fetching experts:", err);
        }
      }

      setExperts(found);
      setFilteredExperts(found);
      setLoading(false);
    };

    fetchExperts();
  }, [patient]);

  // 🔍 Search filter
  useEffect(() => {
    if (!search.trim()) {
      setFilteredExperts(experts);
      return;
    }

    const filtered = experts.filter(
      (exp) =>
        exp.name.toLowerCase().includes(search.toLowerCase()) ||
        exp.location.toLowerCase().includes(search.toLowerCase()) ||
        exp.interests.some((i) =>
          i.toLowerCase().includes(search.toLowerCase())
        )
    );

    setFilteredExperts(filtered);
  }, [search, experts]);

  const toggleFollow = (name) => {
    setFollowed((prev) =>
      prev.includes(name) ? prev.filter((f) => f !== name) : [...prev, name]
    );
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-gray-900">Health Experts</h1>
      <p className="text-gray-600 mb-6">
        Discover global researchers and medical experts aligned with your health
        interests.
      </p>

      {/* 🔍 Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search experts by name, location, or interest..."
            className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-indigo-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* 🧑‍⚕️ Experts List */}
      {loading ? (
        <p className="text-gray-500 text-center mt-10">
          Fetching health experts...
        </p>
      ) : filteredExperts.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExperts.map((expert, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  {expert.name}
                </h2>
                <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded-full flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Verified
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-2">
                🌍 <strong>Location:</strong> {expert.location}
              </p>
              <p className="text-sm text-gray-600 mb-4">
                🔬 <strong>Speciality :</strong>{" "}
                {expert.interests.length > 0
                  ? expert.interests.slice(0, 4).join(", ")
                  : "No interests listed"}
              </p>

              <div className="flex flex-col gap-2 mt-4">
                <button
                  onClick={() => toggleFollow(expert.name)}
                  className={`flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border ${
                    followed.includes(expert.name)
                      ? "bg-indigo-50 border-indigo-300 text-indigo-600"
                      : "border-gray-300 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  {followed.includes(expert.name) ? "Following" : "Follow"}
                </button>

                <button
                  onClick={() =>
                    alert(`Meeting request sent to ${expert.name}`)
                  }
                  className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
                >
                  <Calendar className="w-4 h-4" />
                  Request for Meeting
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-10">
          No experts found for your interests.
        </p>
      )}
    </div>
  );
}
