import React, { useState } from "react";

export default function PubMedSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchPubMed = async () => {
    if (!query.trim()) {
      setError("Please enter a search term.");
      return;
    }

    setError("");
    setLoading(true);
    setResults([]);

    try {
      // Step 1: Search PubMed for IDs
      const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(
        query
      )}&retmode=json&retmax=5`;

      const searchRes = await fetch(searchUrl);
      const searchData = await searchRes.json();

      if (!searchData.esearchresult?.idlist?.length) {
        throw new Error("No results found.");
      }

      const ids = searchData.esearchresult.idlist.join(",");

      // Step 2: Fetch details for those IDs
      const fetchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids}&retmode=json`;
      const fetchRes = await fetch(fetchUrl);
      const fetchData = await fetchRes.json();

      const papers = Object.values(fetchData.result)
        .filter((item) => item.uid)
        .map((item) => ({
          id: item.uid,
          title: item.title,
          authors:
            item.authors?.map((a) => a.name).join(", ") || "Unknown authors",
          source: item.source || "",
          pubDate: item.pubdate || "",
        }));

      setResults(papers);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-md rounded-2xl border border-gray-200">
      <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">
        🔬 PubMed Research Search
      </h1>

      <div className="flex items-center gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter keyword or author (e.g. cancer OR gene therapy)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
        <button
          onClick={searchPubMed}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

      {results.length > 0 && (
        <div className="space-y-4">
          {results.map((paper) => (
            <div
              key={paper.id}
              className="p-4 bg-gray-50 border rounded-lg hover:shadow-sm transition"
            >
              <h2 className="font-semibold text-gray-800">{paper.title}</h2>
              <p className="text-sm text-gray-600 mt-1">
                <strong>Authors:</strong> {paper.authors}
              </p>
              <p className="text-sm text-gray-500">
                {paper.source} ({paper.pubDate})
              </p>
              <a
                href={`https://pubmed.ncbi.nlm.nih.gov/${paper.id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 text-sm mt-2 inline-block hover:underline"
              >
                View on PubMed →
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
