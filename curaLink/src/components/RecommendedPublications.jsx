// import { useEffect, useState, useRef } from "react";
// import { Loader2, AlertCircle } from "lucide-react";
// import { usePatient } from "../context/patientContext";

// export default function RecommendedPublications() {
//   const { patient, loading: patientLoading } = usePatient();
//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const hasFetched = useRef(false); // ✅ Prevent multiple runs

//   // Utility: limit text length
//   const truncateText = (text, length = 120) => {
//     if (!text) return "";
//     return text.length > length ? text.slice(0, length) + "..." : text;
//   };

//   // Fetch helper
//   const searchPubMed = async (query) => {
//     try {
//       // Step 1: search PubMed IDs
//       const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(
//         query
//       )}&retmode=json&retmax=2`;

//       const searchRes = await fetch(searchUrl);
//       if (!searchRes.ok) throw new Error("Search request failed");
//       const searchData = await searchRes.json();

//       const ids = searchData.esearchresult?.idlist || [];
//       if (!ids.length) return [];

//       // Step 2: fetch publication summaries
//       const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(
//         ","
//       )}&retmode=json`;
//       const summaryRes = await fetch(summaryUrl);
//       if (!summaryRes.ok) throw new Error("Summary fetch failed");
//       const summaryData = await summaryRes.json();

//       const papers = Object.values(summaryData.result)
//         .filter((item) => item.uid)
//         .map((item) => ({
//           id: item.uid,
//           title: item.title,
//           authors:
//             item.authors?.map((a) => a.name).join(", ") || "Unknown authors",
//           source: item.source || "",
//           pubDate: item.pubdate || "",
//         }));

//       return papers;
//     } catch (err) {
//       console.error("PubMed fetch error:", err);
//       return [];
//     }
//   };

//   useEffect(() => {
//     const fetchPublications = async () => {
//       // Prevent unnecessary runs
//       if (hasFetched.current || patientLoading || !patient?.interests?.length)
//         return;

//       hasFetched.current = true; // ✅ Mark as fetched

//       setLoading(true);
//       setError("");
//       setResults([]);

//       try {
//         const allResults = [];

//         // Fetch for each interest separately (sequentially to avoid rate limits)
//         for (const interest of patient.interests) {
//           const papers = await searchPubMed(interest);
//           if (papers.length) allResults.push({ interest, papers });
//         }

//         setResults(allResults);
//       } catch (err) {
//         console.error(err);
//         setError("Failed to load recommended publications.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPublications();
//   }, [patient, patientLoading]);

//   // --- UI ---
//   return (
//     <div className="p-4 bg-white rounded-2xl shadow-md">
//       <h2 className="text-xl font-semibold mb-4">
//         🧬 Recommended Publications
//       </h2>

//       {loading && (
//         <div className="flex items-center text-gray-500">
//           <Loader2 className="animate-spin mr-2" /> Loading recommendations...
//         </div>
//       )}

//       {error && (
//         <div className="flex items-center text-red-600">
//           <AlertCircle className="mr-2" /> {error}
//         </div>
//       )}

//       {!loading && !error && results.length === 0 && (
//         <p className="text-gray-500">No recommendations available.</p>
//       )}

//       {!loading &&
//         results.map(({ interest, papers }) => (
//           <div key={interest} className="mb-8">
//             <h3 className="text-lg font-medium text-blue-700 mb-3">
//               {interest}
//             </h3>
//             <div className="grid gap-4 md:grid-cols-2">
//               {papers.map((paper) => (
//                 <div
//                   key={paper.id}
//                   className="p-4 bg-gray-50 border rounded-lg hover:shadow-sm transition"
//                 >
//                   <h2 className="font-semibold text-gray-800">
//                     {truncateText(paper.title, 120)}
//                   </h2>
//                   <p className="text-sm text-gray-600 mt-1">
//                     <strong>Authors:</strong> {paper.authors}
//                   </p>
//                   <p className="text-sm text-gray-500">
//                     {paper.source} ({paper.pubDate})
//                   </p>
//                   <a
//                     href={`https://pubmed.ncbi.nlm.nih.gov/${paper.id}/`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-blue-600 text-sm mt-2 inline-block hover:underline"
//                   >
//                     View on PubMed →
//                   </a>
//                 </div>
//               ))}
//             </div>
//           </div>
//         ))}
//     </div>
//   );
// }

import { useEffect, useState, useRef } from "react";
import { Loader2, AlertCircle } from "lucide-react";

/**
 * Reusable RecommendedPublications component
 * Works for both Patient and Researcher contexts.
 *
 * Props:
 * - user: Object (must contain `interests` array)
 * - loading: Boolean (whether user data is still loading)
 * - title: String (optional custom title for heading)
 */
export default function RecommendedPublications({
  user,
  loading = false,
  title = "Recommended Publications",
}) {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const hasFetched = useRef(false);

  // --- Utility: truncate long text
  const truncateText = (text, length = 120) => {
    if (!text) return "";
    return text.length > length ? text.slice(0, length) + "..." : text;
  };

  // --- Helper: Fetch from PubMed API
  const searchPubMed = async (query) => {
    try {
      const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(
        query
      )}&retmode=json&retmax=3`;

      const searchRes = await fetch(searchUrl);
      if (!searchRes.ok) throw new Error("Search failed");
      const searchData = await searchRes.json();

      const ids = searchData.esearchresult?.idlist || [];
      if (!ids.length) return [];

      const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(
        ","
      )}&retmode=json`;
      const summaryRes = await fetch(summaryUrl);
      if (!summaryRes.ok) throw new Error("Summary fetch failed");
      const summaryData = await summaryRes.json();

      return Object.values(summaryData.result)
        .filter((item) => item.uid)
        .map((item) => ({
          id: item.uid,
          title: item.title,
          authors:
            item.authors?.map((a) => a.name).join(", ") || "Unknown authors",
          source: item.source || "Unknown source",
          pubDate: item.pubdate || "Unknown date",
        }));
    } catch (err) {
      console.error("PubMed fetch error:", err);
      return [];
    }
  };

  // --- Fetch Publications based on Interests
  useEffect(() => {
    const fetchPublications = async () => {
      if (
        hasFetched.current ||
        loading ||
        !user?.interests ||
        user.interests.length === 0
      )
        return;

      hasFetched.current = true;
      setIsLoading(true);
      setError("");
      setResults([]);

      try {
        const allResults = [];
        for (const interest of user.interests) {
          const papers = await searchPubMed(interest);
          if (papers.length) allResults.push({ interest, papers });
        }
        setResults(allResults);
      } catch (err) {
        console.error(err);
        setError("Failed to load recommended publications.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPublications();
  }, [user, loading]);

  // --- UI ---
  return (
    <div className="p-4 bg-white rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">🧬 {title}</h2>

      {isLoading && (
        <div className="flex items-center text-gray-500">
          <Loader2 className="animate-spin mr-2" /> Loading recommendations...
        </div>
      )}

      {error && (
        <div className="flex items-center text-red-600">
          <AlertCircle className="mr-2" /> {error}
        </div>
      )}

      {!isLoading && !error && results.length === 0 && (
        <p className="text-gray-500">No recommendations available.</p>
      )}

      {!isLoading &&
        results.map(({ interest, papers }) => (
          <div key={interest} className="mb-8">
            <h3 className="text-lg font-medium text-blue-700 mb-3">
              {interest}
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {papers.map((paper) => (
                <div
                  key={paper.id}
                  className="p-4 bg-gray-50 border rounded-lg hover:shadow-sm transition"
                >
                  <h2 className="font-semibold text-gray-800">
                    {truncateText(paper.title, 120)}
                  </h2>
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
          </div>
        ))}
    </div>
  );
}
