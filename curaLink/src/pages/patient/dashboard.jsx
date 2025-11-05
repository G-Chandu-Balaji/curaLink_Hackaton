import RecommendedTrials from "../../components/RecommendedTrials";
import RecommendedPublications from "../../components/RecommendedPublications";
import { usePatient } from "../../context/patientContext";

const PatientDashboard = () => {
  const { patient, loading } = usePatient();

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <RecommendedTrials />
      <RecommendedPublications
        user={patient}
        loading={loading}
        title="Recommended Publications for You"
      />
    </div>
  );
};

export default PatientDashboard;
