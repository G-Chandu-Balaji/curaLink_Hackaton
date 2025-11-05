import React, { useState } from "react";
import { ChevronRight, BookOpen, User, Plus, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router";
import API from "../../api/api";

export default function ResearcherSetup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    institution: "",
    specialties: [],
    interests: [],
    orcid: "",
    researchGateProfile: "",
    credentials: [],
    availableForMeetings: false,
  });
  const [newSpecialty, setNewSpecialty] = useState("");
  const [newInterest, setNewInterest] = useState("");

  const specialtyOptions = [
    "Oncology",
    "Neurology",
    "Immunology",
    "Cardiology",
    "Psychiatry",
    "Pharmacology",
  ];

  const interestOptions = [
    "Immunotherapy",
    "Clinical AI",
    "Gene Therapy",
    "Cancer Genomics",
    "Precision Medicine",
  ];

  const handleToggle = (key, value) => {
    setFormData((prev) => {
      const items = prev[key].includes(value)
        ? prev[key].filter((v) => v !== value)
        : [...prev[key], value];
      return { ...prev, [key]: items };
    });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const addCustomItem = (key, newValue, setNewValue) => {
    if (!newValue.trim()) return;
    setFormData((prev) => ({
      ...prev,
      [key]: [...prev[key], newValue.trim()],
    }));
    setNewValue("");
  };

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => s - 1);

  const handleComplete = async () => {
    try {
      console.log("Submitting researcher:", formData);
      const res = await API.post("/researchers", formData);

      if (res.data.success) {
        alert("✅ Researcher profile created successfully!");
        localStorage.setItem(
          "researcherProfile",
          JSON.stringify(res.data.data)
        );
        navigate("/researcher/dashboard");
      } else {
        alert("❌ Something went wrong while saving profile.");
      }
    } catch (err) {
      console.error("Error saving researcher:", err);
      alert("⚠️ Server error while saving researcher data.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <h1 className="text-lg font-semibold text-indigo-600">
          CuraLink — Researcher Setup
        </h1>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {/* Progress Bar */}
          <div className="flex gap-2 mb-8">
            {[1, 2, 3, 4].map((num) => (
              <div
                key={num}
                className={`h-2 flex-1 rounded-full transition ${
                  num <= step ? "bg-indigo-600" : "bg-gray-200"
                }`}
              />
            ))}
          </div>

          {/* Step 1 - Basic Info */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-600" />
                Basic Information
              </h2>
              <p className="text-gray-500 mb-8">
                Let’s start by learning more about you and your background.
              </p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Dr. Jane Smith"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Institution / Organization
                  </label>
                  <input
                    type="text"
                    name="institution"
                    value={formData.institution}
                    onChange={handleInputChange}
                    placeholder="Harvard Medical School"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    placeholder="Describe your background, research, and expertise..."
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Credentials
                  </label>
                  <input
                    type="text"
                    value={formData.credentials}
                    onChange={(e) =>
                      setFormData({ ...formData, credentials: e.target.value })
                    }
                    className="w-full border p-2 rounded-lg"
                    placeholder="e.g. PhD, MD, MSc"
                  />
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full mt-8 bg-indigo-600 text-white rounded-lg py-2.5 hover:bg-indigo-700 flex items-center justify-center"
              >
                Continue <ChevronRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          )}

          {/* Step 2 - Specialties */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Research Specialties
              </h2>
              <p className="text-gray-500 mb-6">
                Select from existing options or add your own specialties.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {specialtyOptions.map((spec) => (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => handleToggle("specialties", spec)}
                    className={`px-3 py-1.5 rounded-full border-2 text-sm transition ${
                      formData.specialties.includes(spec)
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    {spec}
                  </button>
                ))}
              </div>

              {/* Custom specialty input */}
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  value={newSpecialty}
                  onChange={(e) => setNewSpecialty(e.target.value)}
                  placeholder="Add custom specialty"
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
                <button
                  onClick={() =>
                    addCustomItem("specialties", newSpecialty, setNewSpecialty)
                  }
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>

              {/* Display selected specialties */}
              {formData.specialties.length > 0 && (
                <div className="mt-2">
                  <p className="text-sm font-medium text-gray-600 mb-2">
                    Selected Specialties:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {formData.specialties.map((s, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-4 mt-8">
                <button
                  onClick={handleBack}
                  className="flex-1 border border-gray-300 rounded-lg py-2 hover:bg-gray-100"
                >
                  Back
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 bg-indigo-600 text-white rounded-lg py-2 hover:bg-indigo-700"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3 - Interests & Links */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Research Interests & Links
              </h2>

              {/* Interests */}
              <p className="text-gray-500 mb-3">
                Choose your research interests or add custom ones.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleToggle("interests", interest)}
                    className={`px-3 py-1.5 rounded-full border-2 text-sm transition ${
                      formData.interests.includes(interest)
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>

              {/* Custom interest input */}
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  value={newInterest}
                  onChange={(e) => setNewInterest(e.target.value)}
                  placeholder="Add custom interest"
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
                <button
                  onClick={() =>
                    addCustomItem("interests", newInterest, setNewInterest)
                  }
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>

              {/* Display selected interests */}
              {formData.interests.length > 0 && (
                <div className="mt-2 mb-8">
                  <p className="text-sm font-medium text-gray-600 mb-2">
                    Selected Interests:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {formData.interests.map((i, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm rounded-full"
                      >
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* ORCID & ResearchGate */}
              <div className="space-y-6 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    ORCID URL
                  </label>
                  <input
                    type="url"
                    name="orcid"
                    value={formData.orcid}
                    onChange={handleInputChange}
                    placeholder="https://orcid.org/0000-0002-XXXX-XXXX"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    ResearchGate URL
                  </label>
                  <input
                    type="url"
                    name="researchGateProfile"
                    value={formData.researchGateProfile}
                    onChange={handleInputChange}
                    placeholder="https://www.researchgate.net/profile/YourName"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex items-center gap-3 mt-4">
                <input
                  type="checkbox"
                  name="availableForMeetings"
                  checked={formData.availableForMeetings}
                  onChange={handleInputChange}
                  className="w-5 h-5 accent-indigo-600"
                />
                <span className="text-gray-700 font-medium">
                  Available for collaboration or meetings
                </span>
              </label>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={handleBack}
                  className="flex-1 border border-gray-300 rounded-lg py-2 hover:bg-gray-100"
                >
                  Back
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 bg-indigo-600 text-white rounded-lg py-2 hover:bg-indigo-700"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 4 - Review */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                Review Your Profile
              </h2>

              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>Name:</strong> {formData.name || "Not provided"}
                </p>
                <p>
                  <strong>Institution:</strong>{" "}
                  {formData.institution || "Not provided"}
                </p>
                <p>
                  <strong>Bio:</strong> {formData.bio || "Not provided"}
                </p>
                <p>
                  <strong>Specialties:</strong>{" "}
                  {formData.specialties.join(", ") || "None"}
                </p>
                <p>
                  <strong>Interests:</strong>{" "}
                  {formData.interests.join(", ") || "None"}
                </p>
                <p>
                  <strong>ORCID:</strong> {formData.orcid || "Not provided"}
                </p>
                <p>
                  <strong>ResearchGate:</strong>{" "}
                  {formData.researchGateProfile || "Not provided"}
                </p>
                <p>
                  <strong>Available for Meetings:</strong>{" "}
                  {formData.availableForMeetings ? "Yes" : "No"}
                </p>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={handleBack}
                  className="flex-1 border border-gray-300 rounded-lg py-2 hover:bg-gray-100"
                >
                  Back
                </button>
                <button
                  onClick={handleComplete}
                  className="flex-1 bg-indigo-600 text-white rounded-lg py-2 hover:bg-indigo-700"
                >
                  Complete Setup
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
