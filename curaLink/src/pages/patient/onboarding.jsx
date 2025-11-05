import React, { useState } from "react";
import { ChevronRight, MapPin, Trash2, Heart, FileText } from "lucide-react";
import { useNavigate } from "react-router";
import API from "../../api/api";

export default function PatientOnboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    bio: "",
    condition: "",
    conditions: [],
    location: "",
    interests: [],
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddCondition = () => {
    const trimmed = formData.condition.trim();
    if (trimmed && !formData.conditions.includes(trimmed)) {
      setFormData((prev) => ({
        ...prev,
        conditions: [...prev.conditions, trimmed],
        condition: "",
      }));
    }
  };

  const handleRemoveCondition = (cond) => {
    setFormData((prev) => ({
      ...prev,
      conditions: prev.conditions.filter((c) => c !== cond),
    }));
  };

  const handleInterestToggle = (interestId) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter((i) => i !== interestId)
        : [...prev.interests, interestId],
    }));
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;
        setFormData((prev) => ({
          ...prev,
          location: `Lat: ${latitude.toFixed(3)}, Lon: ${longitude.toFixed(3)}`,
        }));
      });
    } else {
      alert("Geolocation not supported by your browser.");
    }
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleComplete = async () => {
    try {
      const payload = {
        fullName: formData.fullName,
        bio: formData.bio,
        conditions: formData.conditions,
        location: formData.location,
      };

      console.log("Submitting profile:", payload);

      const response = await API.post("/patients", payload);

      if (response.data.success) {
        alert("✅ Patient profile saved successfully!");
        localStorage.setItem("patientProfile", JSON.stringify(response.data));
        navigate("/patient/dashboard");
      } else {
        alert("❌ Something went wrong while saving.");
      }
    } catch (error) {
      console.error("Error saving patient:", error);
      alert("⚠️ Server error while saving patient data.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <h1 className="text-lg font-semibold text-indigo-600">
          CuraLink — Patient Onboarding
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

          {/* Step 1 — Name & Bio */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Welcome to CuraLink
              </h2>
              <p className="text-gray-500 mb-8">
                Let’s start by knowing you better.
              </p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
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
                    placeholder="Tell us about yourself"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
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

          {/* Step 2 — Conditions & Location */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Health Conditions
              </h2>
              <p className="text-gray-500 mb-8">
                You can describe your condition naturally — AI can interpret it.
              </p>

              {/* Condition Input */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Add Condition/Interests
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    name="condition"
                    value={formData.condition}
                    onChange={handleInputChange}
                    onKeyDown={(e) => e.key === "Enter" && handleAddCondition()}
                    placeholder="e.g., Diabetes, Hypertension"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                  <button
                    onClick={handleAddCondition}
                    className="bg-indigo-600 text-white px-4 rounded-lg hover:bg-indigo-700"
                  >
                    Add
                  </button>
                </div>

                {formData.conditions.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {formData.conditions.map((cond, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-sm"
                      >
                        <span>{cond}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveCondition(cond)}
                        >
                          <Trash2 className="w-4 h-4 text-indigo-600 hover:text-red-500" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Location */}
              <div className="mt-8">
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Location
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Enter your city or country"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                  <button
                    onClick={handleGetLocation}
                    className="flex items-center gap-2 bg-gray-100 border border-gray-300 rounded-lg px-4 hover:bg-gray-200"
                  >
                    <MapPin className="w-4 h-4 text-indigo-600" />
                    Get Location
                  </button>
                </div>
              </div>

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

          {/* Step 3 — Interests */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Areas of Interest
              </h2>
              <p className="text-gray-500 mb-6">
                Select topics you want updates or resources about.
              </p>

              <div>
                <label className="block text-sm font-medium mb-3">
                  Choose your interests /looking for
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    {
                      id: "treatment",
                      label: "Treatment Options",
                      icon: Heart,
                    },
                    {
                      id: "research",
                      label: "Research Updates",
                      icon: FileText,
                    },
                    {
                      id: "community",
                      label: "Community Support",
                      icon: Heart,
                    },
                    { id: "experts", label: "Expert Advice", icon: FileText },
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleInterestToggle(id)}
                      className={`flex items-center gap-3 p-3 border-2 rounded-lg transition ${
                        formData.interests.includes(id)
                          ? "border-indigo-600 bg-indigo-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <Icon className="w-5 h-5 text-indigo-600" />
                      <span className="font-medium text-gray-700">{label}</span>
                    </button>
                  ))}
                </div>
              </div>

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

          {/* Step 4 — Review */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Review Your Profile
              </h2>

              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>Name:</strong> {formData.fullName || "Not provided"}
                </p>
                <p>
                  <strong>Bio:</strong> {formData.bio || "Not provided"}
                </p>
                <p>
                  <strong>Conditions:</strong>{" "}
                  {formData.conditions.length
                    ? formData.conditions.join(", ")
                    : "None"}
                </p>
                <p>
                  <strong>Location:</strong>{" "}
                  {formData.location || "Not provided"}
                </p>
                <p>
                  <strong>Interests:</strong>{" "}
                  {formData.interests.length
                    ? formData.interests.join(", ")
                    : "None"}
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
