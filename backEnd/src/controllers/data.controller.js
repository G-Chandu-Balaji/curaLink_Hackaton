export const getClinicalTrials = async (req, res) => {
  try {
    const { interests } = req.query;
    if (!interests) {
      return res.status(400).json({ error: "Interests parameter required" });
    }

    const query = interests.split(",").join("+");
    const apiUrl = `https://clinicaltrials.gov/api/v2/studies?format=json&markupFormat=markdown&query.cond=${query}`;

    const response = await fetch(apiUrl);
    const data = await response.json();

    res.json(data);
  } catch (error) {
    console.error("Error fetching clinical trials:", error);
    res.status(500).json({ error: "Failed to fetch clinical trials" });
  }
};

export const getPublications = async (req, res) => {
  try {
    const { interests } = req.query;

    if (!interests) {
      return res.status(400).json({
        success: false,
        error: "Interests parameter is required",
      });
    }

    let interestsArray;
    try {
      interestsArray = JSON.parse(decodeURIComponent(interests));
    } catch (err) {
      return res.status(400).json({
        success: false,
        error: "Invalid interests format",
      });
    }

    if (!Array.isArray(interestsArray) || interestsArray.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Interests must be a non-empty array",
      });
    }

    const allPublications = [];

    // Fetch publications for each interest
    for (const interest of interestsArray) {
      const trimmedInterest = interest.trim();
      if (!trimmedInterest) continue;

      try {
        // Search PubMed for publication IDs
        const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(
          trimmedInterest
        )}&retmode=json&retmax=2`;

        const searchResponse = await fetch(searchUrl);
        const searchData = await searchResponse.json();

        const ids = searchData.esearchresult?.idlist || [];
        if (ids.length === 0) continue;

        // Fetch publication details
        const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(
          ","
        )}&retmode=json`;

        const summaryResponse = await fetch(summaryUrl);
        const summaryData = await summaryResponse.json();

        const results = Object.values(summaryData.result)
          .filter((item) => item.uid)
          .map((pub) => ({
            id: pub.uid,
            title: pub.title,
            source: pub.source,
            pubDate: pub.pubdate,
            link: `https://pubmed.ncbi.nlm.nih.gov/${pub.uid}/`,
            interest: trimmedInterest,
          }));

        allPublications.push(...results);
      } catch (interestError) {
        console.error(
          `Error fetching publications for ${trimmedInterest}:`,
          interestError
        );
        // Continue with other interests even if one fails
      }
    }

    res.json({
      success: true,
      data: allPublications,
    });
  } catch (error) {
    console.error("Error in publications API:", error);
    res.status(500).json({
      success: false,
      error: "Failed to fetch publications",
      details: error.message,
    });
  }
};
