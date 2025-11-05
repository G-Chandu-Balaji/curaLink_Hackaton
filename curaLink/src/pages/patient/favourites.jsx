import { useState } from "react";
import { Bookmark, BookOpen, FlaskConical, User2, Trash2 } from "lucide-react";

export default function Favorites() {
  const [favorites, setFavorites] = useState({
    publications: [
      {
        id: 1,
        title: "Recent Advances in Brain Cancer Immunotherapy",
        author: "Dr. Alice Thompson",
        link: "https://pubmed.gov/123456",
      },
      {
        id: 2,
        title: "Glioma Treatment Breakthroughs (2025 Study)",
        author: "Dr. James Miller",
        link: "https://nature.com/articles/glioma2025",
      },
    ],
    trials: [
      {
        id: 1,
        title: "Lung Cancer Immunotherapy Trial (Phase 2)",
        location: "Stanford Medical Center, USA",
        status: "Recruiting",
      },
      {
        id: 2,
        title: "Glioblastoma Gene Therapy Study",
        location: "Harvard Medical Center, USA",
        status: "Completed",
      },
    ],
    experts: [
      {
        id: 1,
        name: "Dr. Sarah Liu",
        specialty: "Oncology, Brain Tumors",
        affiliation: "Johns Hopkins University",
      },
      {
        id: 2,
        name: "Dr. David Chen",
        specialty: "Cancer Immunotherapy",
        affiliation: "Mayo Clinic",
      },
    ],
  });

  const handleRemove = (type, id) => {
    setFavorites({
      ...favorites,
      [type]: favorites[type].filter((item) => item.id !== id),
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white py-4 px-6 shadow-sm flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900 flex items-center gap-2">
          <Bookmark className="w-6 h-6 text-indigo-600" />
          My Favorites
        </h1>
        <p className="text-sm text-gray-500">Saved items you found important</p>
      </header>

      {/* Main */}
      <main className="flex-1 px-6 py-10 max-w-6xl mx-auto w-full space-y-10">
        {/* Publications */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h2 className="text-xl font-semibold text-gray-800">
              Publications
            </h2>
          </div>
          {favorites.publications.length === 0 ? (
            <p className="text-gray-500">No saved publications.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {favorites.publications.map((pub) => (
                <div
                  key={pub.id}
                  className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 relative hover:shadow-md transition"
                >
                  <button
                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
                    onClick={() => handleRemove("publications", pub.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    {pub.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">By {pub.author}</p>
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 text-sm font-medium hover:underline"
                  >
                    View Publication →
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Clinical Trials */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <FlaskConical className="w-5 h-5 text-indigo-600" />
            <h2 className="text-xl font-semibold text-gray-800">
              Clinical Trials
            </h2>
          </div>
          {favorites.trials.length === 0 ? (
            <p className="text-gray-500">No saved trials.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {favorites.trials.map((trial) => (
                <div
                  key={trial.id}
                  className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 relative hover:shadow-md transition"
                >
                  <button
                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
                    onClick={() => handleRemove("trials", trial.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    {trial.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-1">{trial.location}</p>
                  <p
                    className={`text-xs font-medium ${
                      trial.status === "Recruiting"
                        ? "text-green-600"
                        : "text-gray-500"
                    }`}
                  >
                    Status: {trial.status}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Experts */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <User2 className="w-5 h-5 text-indigo-600" />
            <h2 className="text-xl font-semibold text-gray-800">Experts</h2>
          </div>
          {favorites.experts.length === 0 ? (
            <p className="text-gray-500">No saved experts.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {favorites.experts.map((expert) => (
                <div
                  key={expert.id}
                  className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 relative hover:shadow-md transition"
                >
                  <button
                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
                    onClick={() => handleRemove("experts", expert.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <h3 className="font-semibold text-gray-800 mb-1">
                    {expert.name}
                  </h3>
                  <p className="text-sm text-gray-500">{expert.specialty}</p>
                  <p className="text-sm text-gray-500 mb-2">
                    {expert.affiliation}
                  </p>
                  <button className="text-indigo-600 text-sm font-medium hover:underline">
                    View Profile →
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
