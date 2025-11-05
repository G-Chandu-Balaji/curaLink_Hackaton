// import { useState } from "react";
// import { MapPin, Trash2, Heart, FileText, Save } from "lucide-react";

// export default function Profile() {
//   const [profile, setProfile] = useState({
//     name: "John Doe",
//     bio: "I am living with glioblastoma and looking for new treatment options.",
//     conditions: ["Glioma", "Lung Cancer"],
//     location: "San Francisco, USA",
//     interests: ["treatment", "research"],
//   });
//   const [newCondition, setNewCondition] = useState("");

//   const handleConditionAdd = () => {
//     if (newCondition && !profile.conditions.includes(newCondition)) {
//       setProfile({
//         ...profile,
//         conditions: [...profile.conditions, newCondition],
//       });
//       setNewCondition("");
//     }
//   };

//   const handleConditionRemove = (cond) => {
//     setProfile({
//       ...profile,
//       conditions: profile.conditions.filter((c) => c !== cond),
//     });
//   };

//   const handleInterestToggle = (id) => {
//     setProfile((prev) => ({
//       ...prev,
//       interests: prev.interests.includes(id)
//         ? prev.interests.filter((i) => i !== id)
//         : [...prev.interests, id],
//     }));
//   };

//   const handleSave = () => {
//     console.log("Saved profile:", profile);
//     alert("✅ Profile updated successfully!");
//   };

//   return (
//     <div className="min-h-screen flex flex-col bg-gray-50">
//       {/* Header */}
//       <header className="border-b bg-white py-4 px-6 shadow-sm flex justify-between items-center">
//         <h1 className="text-2xl font-semibold text-gray-900">My Profile</h1>
//         <p className="text-sm text-gray-500">
//           Manage your personal details & preferences
//         </p>
//       </header>

//       {/* Main Content */}
//       <main className="flex-1 px-6 py-10 max-w-4xl mx-auto w-full">
//         <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-8">
//           {/* Basic Info */}
//           <div>
//             <h2 className="text-lg font-semibold mb-4 text-gray-800">
//               Basic Information
//             </h2>

//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Full Name
//             </label>
//             <input
//               type="text"
//               value={profile.name}
//               onChange={(e) => setProfile({ ...profile, name: e.target.value })}
//               className="w-full p-2 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500 outline-none"
//             />

//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Bio
//             </label>
//             <textarea
//               rows={3}
//               value={profile.bio}
//               onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
//               placeholder="Tell us about yourself or your condition..."
//               className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//             />
//           </div>

//           {/* Conditions */}
//           <div>
//             <h2 className="text-lg font-semibold mb-4 text-gray-800">
//               Medical Conditions
//             </h2>
//             <div className="flex items-center gap-3 mb-4">
//               <input
//                 type="text"
//                 placeholder="Add a condition (e.g., Brain Cancer)"
//                 value={newCondition}
//                 onChange={(e) => setNewCondition(e.target.value)}
//                 className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//               <button
//                 onClick={handleConditionAdd}
//                 className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
//               >
//                 Add
//               </button>
//             </div>

//             {profile.conditions.length > 0 && (
//               <div className="flex flex-wrap gap-2">
//                 {profile.conditions.map((cond, i) => (
//                   <div
//                     key={i}
//                     className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-sm"
//                   >
//                     <span>{cond}</span>
//                     <button
//                       type="button"
//                       onClick={() => handleConditionRemove(cond)}
//                     >
//                       <Trash2 className="w-4 h-4 text-indigo-600 hover:text-red-500" />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Location */}
//           <div>
//             <h2 className="text-lg font-semibold mb-4 text-gray-800">
//               Location
//             </h2>
//             <div className="flex items-center gap-3">
//               <input
//                 type="text"
//                 placeholder="Enter your location"
//                 value={profile.location}
//                 onChange={(e) =>
//                   setProfile({ ...profile, location: e.target.value })
//                 }
//                 className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//               <button
//                 type="button"
//                 onClick={() =>
//                   setProfile({ ...profile, location: "Detected via GPS" })
//                 }
//                 className="flex items-center gap-2 border border-indigo-600 text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-50"
//               >
//                 <MapPin className="w-5 h-5" />
//                 Use My Location
//               </button>
//             </div>
//           </div>

//           {/* Interests */}
//           <div>
//             <h2 className="text-lg font-semibold mb-4 text-gray-800">
//               Areas of Interest
//             </h2>
//             <div className="grid sm:grid-cols-2 gap-3">
//               {[
//                 { id: "treatment", label: "Treatment Options", icon: Heart },
//                 { id: "research", label: "Research Updates", icon: FileText },
//                 { id: "community", label: "Community Support", icon: Heart },
//                 { id: "experts", label: "Expert Advice", icon: FileText },
//               ].map(({ id, label, icon: Icon }) => (
//                 <button
//                   key={id}
//                   type="button"
//                   onClick={() => handleInterestToggle(id)}
//                   className={`flex items-center gap-3 p-3 border-2 rounded-lg transition ${
//                     profile.interests.includes(id)
//                       ? "border-blue-600 bg-blue-50"
//                       : "border-gray-200 hover:border-gray-400"
//                   }`}
//                 >
//                   <Icon className="w-5 h-5 text-blue-600" />
//                   <span className="font-medium text-gray-700">{label}</span>
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Save Button */}
//           <div className="pt-6 border-t border-gray-200">
//             <button
//               onClick={handleSave}
//               className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition"
//             >
//               <Save className="w-5 h-5" />
//               Save Changes
//             </button>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

import { MapPin, Heart, FileText } from "lucide-react";
import { usePatient } from "../../context/patientContext";

export default function Profile() {
  const { patient, loading } = usePatient();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600">
        Loading patient profile...
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600">
        No patient data found.
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white py-4 px-6 shadow-sm flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">My Profile</h1>
        <p className="text-sm text-gray-500">Personal information overview</p>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 py-10 max-w-4xl mx-auto w-full">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-8">
          {/* Basic Info */}
          <section>
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              Basic Information
            </h2>
            <p className="text-gray-800 font-medium text-lg">{patient.name}</p>
            <p className="text-gray-600 mt-2">{patient.bio}</p>
          </section>

          {/* Medical Conditions */}
          <section>
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              Medical Conditions/ Interests
            </h2>
            {patient.interests?.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {patient.interests.map((cond, i) => (
                  <span
                    key={i}
                    className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-sm font-medium"
                  >
                    {cond}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No conditions added.</p>
            )}
          </section>

          {/* Location */}
          <section>
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              Location
            </h2>
            <div className="flex items-center gap-2 text-gray-700">
              <MapPin className="w-5 h-5 text-indigo-600" />
              <span>{patient.location || "Not specified"}</span>
            </div>
          </section>

          {/* Interests */}
          <section>
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              Areas of Interest
            </h2>
            {patient.interests?.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-3">
                {patient.interests.map((interest, i) => {
                  const isText = ["research", "experts"].includes(interest);
                  const Icon = isText ? FileText : Heart;
                  const labelMap = {
                    treatment: "Treatment Options",
                    research: "Research Updates",
                    community: "Community Support",
                    experts: "Expert Advice",
                  };

                  return (
                    <div
                      key={i}
                      className="flex items-center gap-3 border border-gray-200 rounded-lg p-3 bg-gray-50"
                    >
                      <Icon className="w-5 h-5 text-indigo-600" />
                      <span className="font-medium text-gray-700">
                        {labelMap[interest] || interest}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-500">No interests selected.</p>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
