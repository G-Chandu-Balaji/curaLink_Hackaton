import { useState } from "react";
import { Plus, Trash2, FileText } from "lucide-react";
import ClinicalTrials from "../../components/clinicalTrialsComoponent";

export default function ResearcherClinicalTrials() {
  const [trials, setTrials] = useState([]);
  const [newTrial, setNewTrial] = useState({
    title: "",
    description: "",
    phase: "",
    status: "",
    eligibility: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewTrial((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddTrial = () => {
    if (!newTrial.title || !newTrial.description) return;
    setTrials([...trials, newTrial]);
    setNewTrial({
      title: "",
      description: "",
      phase: "",
      status: "",
      eligibility: "",
    });
  };

  const handleRemoveTrial = (index) => {
    setTrials(trials.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-indigo-700">
            Manage Clinical Trials
          </h1>
          <p className="text-gray-600 mt-1">
            Add new trials and keep track of your research progress.
          </p>
        </div>
      </header>

      {/* Add New Trial */}
      <div className="bg-white border rounded-2xl shadow-sm p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Add a New Trial
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            name="title"
            value={newTrial.title}
            onChange={handleChange}
            placeholder="Trial Title"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />

          <select
            name="phase"
            value={newTrial.phase}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          >
            <option value="">Select Phase</option>
            <option value="Phase I">Phase I</option>
            <option value="Phase II">Phase II</option>
            <option value="Phase III">Phase III</option>
            <option value="Phase IV">Phase IV</option>
          </select>

          <select
            name="status"
            value={newTrial.status}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          >
            <option value="">Select Status</option>
            <option value="Recruiting">Recruiting</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
          </select>

          <input
            type="text"
            name="eligibility"
            value={newTrial.eligibility}
            onChange={handleChange}
            placeholder="Eligibility Criteria (e.g., Adults 18-65)"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        <textarea
          name="description"
          value={newTrial.description}
          onChange={handleChange}
          placeholder="Describe the trial purpose, objectives, and design..."
          className="border rounded-lg px-4 py-2 mt-4 w-full h-28 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
        />

        <button
          onClick={handleAddTrial}
          className="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Trial
        </button>
      </div>

      {/* Existing Trials */}
      <ClinicalTrials role="researcher" />
    </div>
  );
}
