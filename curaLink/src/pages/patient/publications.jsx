import React, { useState } from "react";
import { Search, Filter, FileText, ExternalLink } from "lucide-react";

export default function Publications() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("recent");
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
      // Step 1: Search PubMed IDs
      const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(
        query
      )}&retmode=json&retmax=5`;

      const searchRes = await fetch(searchUrl);
      const searchData = await searchRes.json();

      if (!searchData.esearchresult?.idlist?.length) {
        throw new Error("No results found.");
      }

      const ids = searchData.esearchresult.idlist.join(",");

      // Step 2: Fetch summary details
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
          link: `https://pubmed.ncbi.nlm.nih.gov/${item.uid}/`,
        }));

      setResults(papers);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white py-4 px-6 shadow-sm flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Publications</h1>
        <p className="text-sm text-gray-500">
          Explore AI-summarized medical research
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 py-10 max-w-6xl mx-auto w-full">
        {/* Search + Filter */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search research papers (e.g., cancer treatment, AI diagnosis)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <button
              onClick={searchPubMed}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2 rounded-lg transition"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-indigo-600" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1 focus:ring-1 focus:ring-indigo-500"
            >
              <option value="recent">Most Recent</option>
              <option value="relevant">Most Relevant</option>
              <option value="top">Top Cited</option>
            </select>
          </div>
        </div>

        {/* Results */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Search Results</h2>

          {error && <p className="text-red-500 mb-3">{error}</p>}

          {loading ? (
            <p className="text-gray-500">Loading results...</p>
          ) : results.length === 0 ? (
            <p className="text-gray-500">
              No publications found. Try adjusting filters.
            </p>
          ) : (
            <div className="space-y-4">
              {results.map((paper) => (
                <div
                  key={paper.id}
                  className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="flex items-start gap-2 text-lg font-semibold text-gray-900 leading-snug">
                      <FileText className="flex-shrink-0 w-[1.3em] h-[1.3em] text-indigo-600 mt-[2px]" />
                      <span className="break-words">{paper.title}</span>
                    </h3>
                    <span className="text-sm text-gray-500">
                      {paper.pubDate}
                    </span>
                  </div>
                  <div className="">
                    <p className="text-sm text-gray-500 mb-1">
                      source :{paper.source}
                    </p>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Authors:</strong> {paper.authors}
                    </p>
                  </div>

                  <a
                    href={paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    View on PubMed <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
