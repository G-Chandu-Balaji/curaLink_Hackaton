import React, { useState } from "react";
import { Star, Trash2, FileText, Users, FlaskConical } from "lucide-react";

const ResearcherFavorites = () => {
  const [favorites, setFavorites] = useState({
    trials: [
      {
        id: 1,
        title: "CAR-T Cell Therapy in Leukemia (Phase II)",
        institute: "Stanford Cancer Center",
        date: "2025-09-14",
      },
    ],
    publications: [
      {
        id: 1,
        title: "AI-driven Protein Folding Analysis",
        journal: "Nature Medicine",
        date: "2025-07-02",
      },
    ],
    collaborators: [
      {
        id: 1,
        name: "Dr. Jane Foster",
        specialization: "Immunology Research",
        institution: "Harvard Medical School",
      },
    ],
  });

  const handleRemove = (type, id) => {
    setFavorites({
      ...favorites,
      [type]: favorites[type].filter((item) => item.id !== id),
    });
  };

  const sectionStyle =
    "bg-white border border-gray-200 rounded-2xl shadow-sm p-6 mb-8";

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h2 className="text-2xl font-semibold text-gray-900 flex items-center gap-2">
          <Star className="text-yellow-500 w-6 h-6" /> My Favorites
        </h2>
        <p className="text-gray-600 mt-2">
          Access your saved clinical trials, publications, and collaborators
          easily from one place.
        </p>
      </div>

      {/* Favorite Trials */}
      <section className={sectionStyle}>
        <div className="flex items-center gap-2 mb-4">
          <FlaskConical className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-medium text-gray-800">
            Saved Clinical Trials
          </h3>
        </div>
        {favorites.trials.length > 0 ? (
          <div className="space-y-4">
            {favorites.trials.map((trial) => (
              <div
                key={trial.id}
                className="flex justify-between items-center bg-gray-50 rounded-lg p-4 border border-gray-100 hover:shadow-md transition"
              >
                <div>
                  <h4 className="text-gray-900 font-semibold">{trial.title}</h4>
                  <p className="text-gray-600 text-sm">
                    {trial.institute} • {trial.date}
                  </p>
                </div>
                <button
                  onClick={() => handleRemove("trials", trial.id)}
                  className="text-gray-400 hover:text-red-500 transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 italic">No favorite trials saved yet.</p>
        )}
      </section>

      {/* Favorite Publications */}
      <section className={sectionStyle}>
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-medium text-gray-800">
            Saved Publications
          </h3>
        </div>
        {favorites.publications.length > 0 ? (
          <div className="space-y-4">
            {favorites.publications.map((pub) => (
              <div
                key={pub.id}
                className="flex justify-between items-center bg-gray-50 rounded-lg p-4 border border-gray-100 hover:shadow-md transition"
              >
                <div>
                  <h4 className="text-gray-900 font-semibold">{pub.title}</h4>
                  <p className="text-gray-600 text-sm">
                    {pub.journal} • {pub.date}
                  </p>
                </div>
                <button
                  onClick={() => handleRemove("publications", pub.id)}
                  className="text-gray-400 hover:text-red-500 transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 italic">No publications saved yet.</p>
        )}
      </section>

      {/* Favorite Collaborators */}
      <section className={sectionStyle}>
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-medium text-gray-800">
            Favorite Collaborators
          </h3>
        </div>
        {favorites.collaborators.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {favorites.collaborators.map((col) => (
              <div
                key={col.id}
                className="bg-gray-50 rounded-lg p-4 border border-gray-100 hover:shadow-md transition flex justify-between items-start"
              >
                <div>
                  <h4 className="text-gray-900 font-semibold">{col.name}</h4>
                  <p className="text-gray-600 text-sm">{col.specialization}</p>
                  <p className="text-gray-500 text-sm italic">
                    {col.institution}
                  </p>
                </div>
                <button
                  onClick={() => handleRemove("collaborators", col.id)}
                  className="text-gray-400 hover:text-red-500 transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 italic">No collaborators saved yet.</p>
        )}
      </section>
    </div>
  );
};

export default ResearcherFavorites;
