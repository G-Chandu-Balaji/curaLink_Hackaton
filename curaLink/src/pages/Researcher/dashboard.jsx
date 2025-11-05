import RecommendedPublications from "../../components/RecommendedPublications";
import RecommendedTrials from "../../components/RecommendedTrials";
import { useResearcher } from "../../context/researcherContext";

const ResearcherDashboard = () => {
  const { researcher, loading } = useResearcher();

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <RecommendedTrials />
      <RecommendedPublications
        user={researcher}
        loading={loading}
        title="Recommended Publications for You"
      />
    </div>
  );
};

export default ResearcherDashboard;
