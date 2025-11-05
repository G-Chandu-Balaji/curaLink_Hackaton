import React, { useEffect, useState } from "react";
import {
  Search,
  UserPlus,
  CheckCircle,
  UserCircle,
  Calendar,
} from "lucide-react";
import { useResearcher } from "../../context/researcherContext";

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

export default function CollaborationHub() {
  const { researcher } = useResearcher();
  const [search, setSearch] = useState("");
  const [collaborators, setCollaborators] = useState([]);
  const [followed, setFollowed] = useState([]);
  const [requested, setRequested] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCollaborators = async () => {
      if (!researcher?.interests || researcher.interests.length === 0) return;

      setLoading(true);
      const found = [];

      for (const interest of researcher.interests) {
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
          console.error("Error fetching collaborators:", err);
        }
      }

      setCollaborators(found);
      setLoading(false);
    };

    fetchCollaborators();
  }, [researcher]);

  const toggleFollow = (name) => {
    setFollowed((prev) =>
      prev.includes(name) ? prev.filter((f) => f !== name) : [...prev, name]
    );
  };

  const requestMeeting = (name) => {
    setRequested((prev) => [...prev, name]);
    alert(`Meeting request sent to ${name}`);
  };

  const filtered = collaborators.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.interests.some((i) => i.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Collaboration Hub
          </h2>
          <p className="text-gray-600 mt-2">
            Discover researchers sharing your interests from ORCID.
          </p>
        </div>
        <div className="relative mt-4 sm:mt-0">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by name or interest..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-72 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 mt-10">
          Fetching collaborators...
        </p>
      ) : filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((col, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  {col.name}
                </h2>
                <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded-full flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Verified
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-2">
                🌍 <strong>Location:</strong> {col.location}
              </p>
              <p className="text-sm text-gray-600 mb-4">
                🔬 <strong>Interests:</strong>{" "}
                {col.interests.length > 0
                  ? col.interests.slice(0, 6).join(", ")
                  : "No interests listed"}
              </p>

              <div className="flex flex-col gap-2 mt-4">
                <button
                  onClick={() => toggleFollow(col.name)}
                  className={`flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border ${
                    followed.includes(col.name)
                      ? "bg-indigo-50 border-indigo-300 text-indigo-600"
                      : "border-gray-300 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  {followed.includes(col.name) ? "Following" : "Follow"}
                </button>

                <button
                  onClick={() => requestMeeting(col.name)}
                  disabled={requested.includes(col.name)}
                  className={`flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition ${
                    requested.includes(col.name)
                      ? "bg-gray-100 text-gray-500 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  {requested.includes(col.name)
                    ? "Requested"
                    : "Request for Meeting"}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-10">
          No collaborators found for your interests.
        </p>
      )}
    </div>
  );
}
