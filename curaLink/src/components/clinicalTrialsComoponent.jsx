import { useEffect, useState } from "react";
import { Search, MapPin, Filter } from "lucide-react";
import { usePatient } from "../context/patientContext";
import { useResearcher } from "../context/researcherContext";

export default function ClinicalTrials({ role = "patient" }) {
  let patient = null;
  let researcher = null;

  try {
    patient = usePatient()?.patient || null;
  } catch {
    patient = null;
  }

  try {
    researcher = useResearcher()?.researcher || null;
  } catch {
    researcher = null;
  }

  const [query, setQuery] = useState("");
  const [phaseFilter, setPhaseFilter] = useState("all");
  const [location, setLocation] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loadingSearch, setLoadingSearch] = useState(false);

  // ✅ Use whichever context is active
  const interests =
    role === "patient"
      ? patient?.interests || patient?.conditions || []
      : researcher?.interests || researcher?.researchFocus || [];

  // ✅ Build query string
  const buildQuery = (baseQuery) => {
    if (!baseQuery) {
      return interests.length > 0 ? interests.join("+") : "cancer";
    }
    return baseQuery.trim().replace(/\s+/g, "+");
  };

  // 📡 Fetch function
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

      {role === "patient" ? (
        <button
          onClick={() =>
            (window.location.href = `mailto:${trial.contactEmail}`)
          }
          className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
        >
          Contact Trial Administrator
        </button>
      ) : (
        <span className="text-sm text-gray-500 italic">
          Read-only view for researchers
        </span>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-gray-900 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">
            {role === "patient"
              ? "Clinical Trials for You"
              : "Explore Clinical Trials"}
          </h1>
          <p className="text-gray-600">
            {role === "patient"
              ? "Find trials relevant to your interests and health."
              : "Browse and study ongoing or completed trials."}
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

        {/* Results */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Results</h2>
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
