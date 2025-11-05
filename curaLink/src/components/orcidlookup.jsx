import React, { useState } from "react";

export default function OrcidLookup() {
  const [orcidId, setOrcidId] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!orcidId.trim()) {
      setError("Please enter a valid ORCID iD.");
      return;
    }

    setError("");
    setLoading(true);
    setData(null);

    try {
      const response = await fetch(
        `https://pub.orcid.org/v3.0/${orcidId}/record`,
        {
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`ORCID ID not found (${response.status})`);
      }

      const result = await response.json();
      console.log(" result", result);
      const name = result?.person?.name
        ? `${result.person.name["given-names"]?.value || ""} ${
            result.person.name["family-name"]?.value || ""
          }`.trim()
        : "Name not available";

      const biography =
        result?.person?.biography?.content || "No biography found.";

      setData({ name, biography, raw: result });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md border border-gray-200">
      <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">
        🔍 ORCID Researcher Lookup
      </h1>

      <div className="flex items-center gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter ORCID iD (e.g. 0000-0002-1825-0097)"
          value={orcidId}
          onChange={(e) => setOrcidId(e.target.value)}
          className="flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition"
        >
          {loading ? "Loading..." : "Search"}
        </button>
      </div>

      {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

      {data && (
        <div className="mt-4 bg-gray-50 p-4 rounded-lg">
          <h2 className="text-lg font-semibold text-gray-800">
            👤 {data.name}
          </h2>
          <p className="text-gray-700 mt-2">{data.biography}</p>

          <details className="mt-4">
            <summary className="cursor-pointer text-blue-600 font-medium">
              View Raw JSON
            </summary>
            <pre className="bg-gray-900 text-green-400 text-xs p-3 mt-2 rounded-lg overflow-x-auto max-h-60">
              {JSON.stringify(data.raw, null, 2)}
            </pre>
          </details>
        </div>
      )}
    </div>
  );
}
