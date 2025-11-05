import React, { useState } from "react";

export default function SemanticScholarSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchPapers = async () => {
    if (!query.trim()) {
      setError("Please enter a search term.");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);

    try {
      const url = `https://api.semanticscholar.org/graph/v1/paper/search?query=${encodeURIComponent(
        query
      )}&limit=5&fields=title,authors,year,abstract,url,citationCount`;

      const res = await fetch(url);
      const data = await res.json();

      if (!data.data || data.data.length === 0) {
        throw new Error("No results found.");
      }

      const papers = data.data.map((paper) => ({
        id: paper.paperId,
        title: paper.title,
        authors:
          paper.authors?.map((a) => a.name).join(", ") || "Unknown authors",
        year: paper.year || "N/A",
        abstract: paper.abstract || "No abstract available.",
        citations: paper.citationCount || 0,
        url: paper.url,
      }));

      setResults(papers);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md border border-gray-200">
      <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">
        📚 Semantic Scholar Paper Search
      </h1>

      <div className="flex items-center gap-2 mb-4">
        <input
          type="text"
          placeholder="Search topic or author (e.g. deep learning, CRISPR)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
        <button
          onClick={searchPapers}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition"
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
              className="p-4 bg-gray-50 border rounded-lg hover:shadow transition"
            >
              <h2 className="text-lg font-semibold text-gray-800">
                {paper.title}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                <strong>Authors:</strong> {paper.authors}
              </p>
              <p className="text-sm text-gray-500">
                {paper.year} • Citations: {paper.citations}
              </p>
              <p className="text-sm text-gray-700 mt-2">
                {paper.abstract.length > 250
                  ? paper.abstract.slice(0, 250) + "..."
                  : paper.abstract}
              </p>
              <a
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 text-sm mt-2 inline-block hover:underline"
              >
                View on Semantic Scholar →
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
