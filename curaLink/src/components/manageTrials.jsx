import React, { useState } from "react";
import { Plus, Edit3, Trash2, CheckCircle2, FileText } from "lucide-react";

const TrialTracker = () => {
  const [trials, setTrials] = useState([
    {
      id: 1,
      title: "Glioma CAR-T Cell Therapy Trial",
      phase: "Phase II",
      status: "Recruiting",
      location: "Mayo Clinic, USA",
      summary:
        "Exploring CAR-T cell immunotherapy for high-grade glioma with promising tumor response rates.",
    },
    {
      id: 2,
      title: "Lung Cancer Gene Therapy",
      phase: "Phase I",
      status: "Completed",
      location: "AIIMS, India",
      summary:
        "Evaluating gene expression modulation in non-small-cell lung cancer to improve patient outcomes.",
    },
  ]);

  const [formData, setFormData] = useState({
    title: "",
    phase: "",
    status: "",
    location: "",
    summary: "",
  });

  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.phase || !formData.status) return;

    if (editingId) {
      setTrials((prev) =>
        prev.map((t) =>
          t.id === editingId ? { ...formData, id: editingId } : t
        )
      );
      setEditingId(null);
    } else {
      setTrials([{ ...formData, id: Date.now() }, ...trials]);
    }

    setFormData({
      title: "",
      phase: "",
      status: "",
      location: "",
      summary: "",
    });
  };

  const handleEdit = (trial) => {
    setFormData(trial);
    setEditingId(trial.id);
  };

  const handleDelete = (id) => {
    setTrials(trials.filter((t) => t.id !== id));
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900">
          Manage Clinical Trials
        </h2>
        <p className="text-gray-600 mt-2">
          Add, edit, or review your clinical trials with AI-generated summaries.
        </p>
      </div>

      {/* Add/Edit Trial Form */}
      <form
        onSubmit={handleAddOrEdit}
        className="bg-white p-5 border border-gray-200 rounded-xl shadow-sm mb-8"
      >
        <h3 className="text-lg font-medium mb-4 text-gray-800">
          {editingId ? "Edit Clinical Trial" : "Add New Clinical Trial"}
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Trial Title"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <input
            type="text"
            name="phase"
            value={formData.phase}
            onChange={handleChange}
            placeholder="Phase (e.g. Phase I, II, III)"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="">Select Status</option>
            <option value="Recruiting">Recruiting</option>
            <option value="Completed">Completed</option>
            <option value="Paused">Paused</option>
          </select>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Location"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <textarea
          name="summary"
          value={formData.summary}
          onChange={handleChange}
          placeholder="AI-generated summary (or write manually)..."
          rows={3}
          className="w-full mt-4 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />

        <button
          type="submit"
          className="mt-4 flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-4 h-4" />
          {editingId ? "Update Trial" : "Add Trial"}
        </button>
      </form>

      {/* Trials List */}
      <div className="space-y-5">
        {trials.map((trial) => (
          <div
            key={trial.id}
            className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 hover:shadow-md transition"
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-1">
                  {trial.title}
                </h4>
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">Phase:</span> {trial.phase}
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">Status:</span> {trial.status}
                </p>
                <p className="text-sm text-gray-600 mb-3">
                  <span className="font-medium">Location:</span>{" "}
                  {trial.location}
                </p>
                <div className="flex items-start gap-2 text-gray-700">
                  <FileText className="w-4 h-4 mt-0.5 text-blue-600" />
                  <p className="text-sm">{trial.summary}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleEdit(trial)}
                  className="p-2 text-blue-600 hover:text-blue-800"
                >
                  <Edit3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleDelete(trial.id)}
                  className="p-2 text-red-600 hover:text-red-800"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {trial.status === "Completed" && (
              <div className="mt-3 flex items-center text-green-600 text-sm">
                <CheckCircle2 className="w-4 h-4 mr-1" /> Trial Completed
              </div>
            )}
          </div>
        ))}

        {trials.length === 0 && (
          <p className="text-gray-500 text-center">
            No clinical trials added yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default TrialTracker;
