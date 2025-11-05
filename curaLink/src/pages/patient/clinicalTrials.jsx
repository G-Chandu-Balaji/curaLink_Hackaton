// // import { useEffect, useState } from "react";
// // import { Search, MapPin, Filter } from "lucide-react";

// // export default function ClinicalTrials() {
// //   const [query, setQuery] = useState("cancer immunotherapy");
// //   const [phaseFilter, setPhaseFilter] = useState("all");
// //   const [location, setLocation] = useState("");
// //   const [results, setResults] = useState([]);
// //   const [loading, setLoading] = useState(false);

// //   // 🧠 Fetch trials via the package
// //   const fetchClinicalTrials = async (searchQuery = query) => {
// //     try {
// //       setLoading(true);

// //       const response = await fetch(
// //         "https://clinicaltrials.gov/api/v2/studies?format=json&markupFormat=markdown&query.cond=lung+cancer"
// //       );
// //       const data = await response.json();

// //       // Map and simplify data structure
// //       const simplified = data.studies.map((s, index) => {
// //         const ps = s.protocolSection || {};
// //         return {
// //           id: ps.identificationModule?.nctId || index,
// //           title:
// //             ps.identificationModule?.briefTitle ||
// //             ps.identificationModule?.officialTitle ||
// //             "Untitled Trial",
// //           status: ps.statusModule?.overallStatus || "Status not available",
// //           location:
// //             ps.contactsLocationsModule?.locations?.[0]?.facility ||
// //             "Location not available",
// //           place:
// //             [
// //               ps.contactsLocationsModule?.locations?.[0]?.city,
// //               ps.contactsLocationsModule?.locations?.[0]?.country,
// //             ]
// //               .filter(Boolean)
// //               .join(", ") || "N/A",
// //           summary: ps.descriptionModule?.briefSummary || "No summary provided",
// //           contactEmail:
// //             ps.contactsLocationsModule?.locations?.[0]?.email ||
// //             "contact@research.org",
// //           phase:
// //             ps.designModule?.phases?.join(", ") || "Phase info not available",
// //         };
// //       });

// //       setResults(simplified);
// //     } catch (error) {
// //       console.error("Error fetching trials:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // 📡 Run on mount
// //   useEffect(() => {
// //     fetchClinicalTrials();
// //   }, []);

// //   const handleSearch = () => {
// //     fetchClinicalTrials(query);
// //   };

// //   const handleGetLocation = () => {
// //     if (navigator.geolocation) {
// //       navigator.geolocation.getCurrentPosition(
// //         (pos) => {
// //           const { latitude, longitude } = pos.coords;
// //           setLocation(
// //             `Lat: ${latitude.toFixed(2)}, Lng: ${longitude.toFixed(2)}`
// //           );
// //         },
// //         (err) => console.error(err)
// //       );
// //     } else {
// //       alert("Geolocation not supported in this browser.");
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-white text-gray-900 px-6 py-10">
// //       <div className="max-w-5xl mx-auto">
// //         {/* Header */}
// //         <div className="mb-10">
// //           <h1 className="text-3xl font-bold mb-2">Clinical Trials Search</h1>
// //           <p className="text-gray-600">
// //             Discover clinical trials tailored to your conditions and interests.
// //           </p>
// //         </div>

// //         {/* Search Bar */}
// //         <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8 shadow-sm">
// //           <div className="flex flex-col md:flex-row gap-4">
// //             <div className="flex-1 relative">
// //               <Search className="absolute top-3 left-3 text-gray-400 w-5 h-5" />
// //               <input
// //                 type="text"
// //                 placeholder="Type keywords e.g., Lung Cancer Immunotherapy"
// //                 value={query}
// //                 onChange={(e) => setQuery(e.target.value)}
// //                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
// //               />
// //             </div>

// //             <button
// //               onClick={handleSearch}
// //               className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2 rounded-lg transition"
// //             >
// //               {loading ? "Searching..." : "Search"}
// //             </button>
// //           </div>

// //           {/* Filters */}
// //           <div className="flex flex-wrap items-center gap-4 mt-4">
// //             <div className="flex items-center gap-2">
// //               <Filter className="w-4 h-4 text-indigo-600" />
// //               <select
// //                 value={phaseFilter}
// //                 onChange={(e) => setPhaseFilter(e.target.value)}
// //                 className="border border-gray-300 rounded-lg px-3 py-1 focus:ring-1 focus:ring-indigo-500"
// //               >
// //                 <option value="all">All Phases</option>
// //                 <option value="Recruiting">Recruiting</option>
// //                 <option value="Completed">Completed</option>
// //               </select>
// //             </div>

// //             <div className="flex items-center gap-2">
// //               <MapPin className="w-4 h-4 text-indigo-600" />
// //               <input
// //                 type="text"
// //                 placeholder="Location (optional)"
// //                 value={location}
// //                 onChange={(e) => setLocation(e.target.value)}
// //                 className="border border-gray-300 rounded-lg px-3 py-1 focus:ring-1 focus:ring-indigo-500"
// //               />
// //               <button
// //                 onClick={handleGetLocation}
// //                 className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
// //               >
// //                 Use Current Location
// //               </button>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Results Section */}
// //         <div>
// //           <h2 className="text-xl font-semibold mb-4">Recommended Trials</h2>

// //           {loading ? (
// //             <p className="text-gray-500">Loading trials...</p>
// //           ) : results.length === 0 ? (
// //             <p className="text-gray-500">
// //               No results found. Try adjusting your search filters.
// //             </p>
// //           ) : (
// //             <div className="space-y-4">
// //               {results
// //                 .filter((trial) =>
// //                   phaseFilter === "all"
// //                     ? true
// //                     : trial.status
// //                         .toLowerCase()
// //                         .includes(phaseFilter.toLowerCase())
// //                 )
// //                 .map((trial) => (
// //                   <div
// //                     key={trial.id}
// //                     className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
// //                   >
// //                     <div className="flex items-center justify-between mb-2">
// //                       <h3 className="text-lg font-semibold text-gray-900">
// //                         {trial.title}
// //                       </h3>
// //                       <span
// //                         className={`text-sm font-medium px-2 py-1 rounded-full ${
// //                           trial.status.toLowerCase().includes("recruiting")
// //                             ? "bg-green-100 text-green-700"
// //                             : "bg-gray-200 text-gray-700"
// //                         }`}
// //                       >
// //                         {trial.status}
// //                       </span>
// //                     </div>
// //                     <p className="text-sm text-gray-500 mb-2">
// //                       <MapPin className="inline w-4 h-4 mr-1 text-indigo-500" />
// //                       {trial.location} ({trial.place})
// //                     </p>
// //                     <p className="text-gray-700 mb-4">{trial.summary}</p>

// //                     <button
// //                       onClick={() =>
// //                         (window.location.href = `mailto:${trial.contactEmail}`)
// //                       }
// //                       className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
// //                     >
// //                       Contact Trial Administrator
// //                     </button>
// //                   </div>
// //                 ))}
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// // import { usePatient } from "../context/PatientContext";
// import { Search, MapPin, Filter } from "lucide-react";
// import { usePatient } from "../../context/patientContext";

// export default function ClinicalTrials() {
//   const { patient } = usePatient();
//   const [query, setQuery] = useState("");
//   const [phaseFilter, setPhaseFilter] = useState("all");
//   const [location, setLocation] = useState("");
//   const [recommended, setRecommended] = useState([]);
//   const [searchResults, setSearchResults] = useState([]);
//   const [loadingRecommended, setLoadingRecommended] = useState(false);
//   const [loadingSearch, setLoadingSearch] = useState(false);

//   // ✅ Build query string
//   const buildQuery = (baseQuery) => {
//     if (!baseQuery) {
//       const interests = patient?.interests || patient?.conditions || [];
//       return interests.length > 0 ? interests.join("+") : "cancer";
//     }
//     return baseQuery.trim().replace(/\s+/g, "+");
//   };

//   // 📡 Fetch function (used by both)
//   const fetchTrials = async (searchQuery, setData, setLoading) => {
//     try {
//       setLoading(true);
//       const builtQuery = buildQuery(searchQuery);

//       const url = `https://clinicaltrials.gov/api/v2/studies?format=json&markupFormat=markdown&query.cond=${builtQuery}`;
//       const response = await fetch(url);
//       const data = await response.json();

//       if (!data?.studies) {
//         setData([]);
//         return;
//       }

//       const simplified = data.studies.map((s, index) => {
//         const ps = s.protocolSection || {};
//         return {
//           id: ps.identificationModule?.nctId || index,
//           title:
//             ps.identificationModule?.briefTitle ||
//             ps.identificationModule?.officialTitle ||
//             "Untitled Trial",
//           status: ps.statusModule?.overallStatus || "Status not available",
//           location:
//             ps.contactsLocationsModule?.locations?.[0]?.facility ||
//             "Location not available",
//           place:
//             [
//               ps.contactsLocationsModule?.locations?.[0]?.city,
//               ps.contactsLocationsModule?.locations?.[0]?.country,
//             ]
//               .filter(Boolean)
//               .join(", ") || "N/A",
//           summary: ps.descriptionModule?.briefSummary || "No summary provided",
//           contactEmail:
//             ps.contactsLocationsModule?.locations?.[0]?.email ||
//             "contact@research.org",
//           phase:
//             ps.designModule?.phases?.join(", ") || "Phase info not available",
//         };
//       });

//       setData(simplified);
//     } catch (error) {
//       console.error("Error fetching trials:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🩺 Auto-fetch recommended on mount
//   useEffect(() => {
//     if (patient) {
//       fetchTrials("", setRecommended, setLoadingRecommended);
//     }
//   }, [patient]);

//   const handleSearch = () => {
//     if (query.trim() === "") return;
//     fetchTrials(query, setSearchResults, setLoadingSearch);
//   };

//   const handleGetLocation = () => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         (pos) => {
//           const { latitude, longitude } = pos.coords;
//           setLocation(
//             `Lat: ${latitude.toFixed(2)}, Lng: ${longitude.toFixed(2)}`
//           );
//         },
//         (err) => console.error(err)
//       );
//     } else {
//       alert("Geolocation not supported in this browser.");
//     }
//   };

//   const renderTrialCard = (trial) => (
//     <div
//       key={trial.id}
//       className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
//     >
//       <div className="flex items-center justify-between mb-2">
//         <h3 className="text-lg font-semibold text-gray-900">{trial.title}</h3>
//         <span
//           className={`text-sm font-medium px-2 py-1 rounded-full ${
//             trial.status.toLowerCase().includes("recruiting")
//               ? "bg-green-100 text-green-700"
//               : "bg-gray-200 text-gray-700"
//           }`}
//         >
//           {trial.status}
//         </span>
//       </div>
//       <p className="text-sm text-gray-500 mb-2">
//         <MapPin className="inline w-4 h-4 mr-1 text-indigo-500" />
//         {trial.location} ({trial.place})
//       </p>
//       <p className="text-gray-700 mb-4">{trial.summary}</p>

//       <button
//         onClick={() => (window.location.href = `mailto:${trial.contactEmail}`)}
//         className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
//       >
//         Contact Trial Administrator
//       </button>
//     </div>
//   );

//   // ✨ Personalized text
//   const patientInterests = patient?.interests || patient?.conditions || [];
//   const interestsText =
//     patientInterests.length > 0
//       ? `Based on your interests: ${patientInterests.join(", ")}`
//       : "We’ll recommend more trials once you add interests in your profile.";

//   return (
//     <div className="min-h-screen bg-white text-gray-900 px-6 py-10">
//       <div className="max-w-5xl mx-auto">
//         {/* Header */}
//         <div className="mb-10">
//           <h1 className="text-3xl font-bold mb-2">Clinical Trials</h1>
//           <p className="text-gray-600">
//             Explore ongoing and completed clinical trials, personalized for you.
//           </p>
//         </div>

//         {/* Search Bar */}
//         <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8 shadow-sm">
//           <div className="flex flex-col md:flex-row gap-4">
//             <div className="flex-1 relative">
//               <Search className="absolute top-3 left-3 text-gray-400 w-5 h-5" />
//               <input
//                 type="text"
//                 placeholder="Search trials (e.g., Lung Cancer Immunotherapy)"
//                 value={query}
//                 onChange={(e) => setQuery(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
//               />
//             </div>

//             <button
//               onClick={handleSearch}
//               disabled={loadingSearch}
//               className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2 rounded-lg transition"
//             >
//               {loadingSearch ? "Searching..." : "Search"}
//             </button>
//           </div>

//           {/* Filters */}
//           <div className="flex flex-wrap items-center gap-4 mt-4">
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-indigo-600" />
//               <select
//                 value={phaseFilter}
//                 onChange={(e) => setPhaseFilter(e.target.value)}
//                 className="border border-gray-300 rounded-lg px-3 py-1 focus:ring-1 focus:ring-indigo-500"
//               >
//                 <option value="all">All Phases</option>
//                 <option value="Recruiting">Recruiting</option>
//                 <option value="Completed">Completed</option>
//               </select>
//             </div>

//             <div className="flex items-center gap-2">
//               <MapPin className="w-4 h-4 text-indigo-600" />
//               <input
//                 type="text"
//                 placeholder="Location (optional)"
//                 value={location}
//                 onChange={(e) => setLocation(e.target.value)}
//                 className="border border-gray-300 rounded-lg px-3 py-1 focus:ring-1 focus:ring-indigo-500"
//               />
//               <button
//                 onClick={handleGetLocation}
//                 className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
//               >
//                 Use Current Location
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* 🧠 Recommended Section */}
//         <div className="mb-10">
//           <h2 className="text-2xl font-semibold mb-2">
//             ✨ Recommended for You
//           </h2>
//           <p className="text-gray-500 mb-4 italic">{interestsText}</p>

//           {loadingRecommended ? (
//             <p className="text-gray-500">Loading recommendations...</p>
//           ) : recommended.length === 0 ? (
//             <p className="text-gray-500">
//               No recommendations found. Try adding more interests in your
//               profile.
//             </p>
//           ) : (
//             <div className="space-y-4">
//               {recommended
//                 .filter((trial) =>
//                   phaseFilter === "all"
//                     ? true
//                     : trial.status
//                         .toLowerCase()
//                         .includes(phaseFilter.toLowerCase())
//                 )
//                 .slice(0, 5)
//                 .map(renderTrialCard)}
//             </div>
//           )}
//         </div>

//         {/* 🔍 Search Results Section */}
//         <div>
//           <h2 className="text-2xl font-semibold mb-4">🔍 Search Results</h2>
//           {loadingSearch ? (
//             <p className="text-gray-500">Searching trials...</p>
//           ) : searchResults.length === 0 ? (
//             <p className="text-gray-500">No search results yet.</p>
//           ) : (
//             <div className="space-y-4">
//               {searchResults
//                 .filter((trial) =>
//                   phaseFilter === "all"
//                     ? true
//                     : trial.status
//                         .toLowerCase()
//                         .includes(phaseFilter.toLowerCase())
//                 )
//                 .map(renderTrialCard)}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { Search, MapPin, Filter } from "lucide-react";
import { usePatient } from "../../context/patientContext";

export default function ClinicalTrials() {
  const { patient } = usePatient();
  const [query, setQuery] = useState("");
  const [phaseFilter, setPhaseFilter] = useState("all");
  const [location, setLocation] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loadingSearch, setLoadingSearch] = useState(false);

  // ✅ Build query string
  const buildQuery = (baseQuery) => {
    if (!baseQuery) {
      const interests = patient?.interests || patient?.conditions || [];
      return interests.length > 0 ? interests.join("+") : "cancer";
    }
    return baseQuery.trim().replace(/\s+/g, "+");
  };

  // 📡 Fetch function (for search only now)
  const fetchTrials = async (searchQuery) => {
    try {
      setLoadingSearch(true);
      const builtQuery = buildQuery(searchQuery);

      const url = `https://clinicaltrials.gov/api/v2/studies?format=json&markupFormat=markdown&query.cond=${builtQuery}`;
      const response = await fetch(url);
      const data = await response.json();

      if (!data?.studies) {
        setSearchResults([]);
        return;
      }

      const simplified = data.studies.map((s, index) => {
        const ps = s.protocolSection || {};
        return {
          id: ps.identificationModule?.nctId || index,
          title:
            ps.identificationModule?.briefTitle ||
            ps.identificationModule?.officialTitle ||
            "Untitled Trial",
          status: ps.statusModule?.overallStatus || "Status not available",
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
          summary: ps.descriptionModule?.briefSummary || "No summary provided",
          contactEmail:
            ps.contactsLocationsModule?.locations?.[0]?.email ||
            "contact@research.org",
          phase:
            ps.designModule?.phases?.join(", ") || "Phase info not available",
        };
      });

      // ✅ Only 5 results
      setSearchResults(simplified.slice(0, 5));
    } catch (error) {
      console.error("Error fetching trials:", error);
    } finally {
      setLoadingSearch(false);
    }
  };

  const handleSearch = () => {
    if (query.trim() === "") return;
    fetchTrials(query);
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setLocation(
            `Lat: ${latitude.toFixed(2)}, Lng: ${longitude.toFixed(2)}`
          );
        },
        (err) => console.error(err)
      );
    } else {
      alert("Geolocation not supported in this browser.");
    }
  };

  const renderTrialCard = (trial) => (
    <div
      key={trial.id}
      className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{trial.title}</h3>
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
        {trial.summary?.length > 200
          ? trial.summary.slice(0, 200) + "..."
          : trial.summary}
      </p>

      <button
        onClick={() => (window.location.href = `mailto:${trial.contactEmail}`)}
        className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
      >
        Contact Trial Administrator
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-gray-900 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Clinical Trials</h1>
          <p className="text-gray-600">
            Explore ongoing and completed clinical trials.
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute top-3 left-3 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search trials (e.g., Lung Cancer Immunotherapy)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <button
              onClick={handleSearch}
              disabled={loadingSearch}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2 rounded-lg transition"
            >
              {loadingSearch ? "Searching..." : "Search"}
            </button>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-indigo-600" />
              <select
                value={phaseFilter}
                onChange={(e) => setPhaseFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-1 focus:ring-1 focus:ring-indigo-500"
              >
                <option value="all">All Phases</option>
                <option value="Recruiting">Recruiting</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-indigo-600" />
              <input
                type="text"
                placeholder="Location (optional)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-1 focus:ring-1 focus:ring-indigo-500"
              />
              <button
                onClick={handleGetLocation}
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Use Current Location
              </button>
            </div>
          </div>
        </div>

        {/* 🔍 Search Results Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">🔍 Search Results</h2>
          {loadingSearch ? (
            <p className="text-gray-500">Searching trials...</p>
          ) : searchResults.length === 0 ? (
            <p className="text-gray-500">
              No results found. Try searching for another term.
            </p>
          ) : (
            <div className="space-y-4">
              {searchResults
                .filter((trial) =>
                  phaseFilter === "all"
                    ? true
                    : trial.status
                        .toLowerCase()
                        .includes(phaseFilter.toLowerCase())
                )
                .map(renderTrialCard)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
