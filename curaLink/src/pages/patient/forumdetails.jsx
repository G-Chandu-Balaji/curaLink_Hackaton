import React, { useState } from "react";
import { ArrowLeft, UserCircle, Send, MessageSquare } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const ForumDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Dummy question and replies (replace with backend data later)
  const [thread, setThread] = useState({
    id,
    title: "New Treatment Options for Glioma",
    author: "John Doe (Patient)",
    content:
      "Are there any promising therapies or trials for high-grade glioma patients in 2025?",
    replies: [
      {
        id: 1,
        author: "Dr. Smith (Researcher)",
        content:
          "Yes, there are CAR-T and mRNA-based glioma therapies being tested in current trials.",
      },
      {
        id: 2,
        author: "Dr. Aditi Verma (Neuro-Oncologist)",
        content:
          "I recommend checking ongoing phase-II clinical trials in India under AIIMS and NIMHANS.",
      },
    ],
  });

  const [reply, setReply] = useState("");

  const handleAddReply = (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    const newReply = {
      id: Date.now(),
      author: "Dr. Alex Kim (Researcher)",
      content: reply,
    };
    setThread({ ...thread, replies: [...thread.replies, newReply] });
    setReply("");
  };

  const relatedPosts = [
    {
      id: 101,
      title: "AI in Brain Tumor Diagnosis",
      snippet:
        "Researchers are now leveraging AI to assist in accurate glioma classification using MRI data.",
    },
    {
      id: 102,
      title: "CAR-T Therapy Success Rates",
      snippet:
        "New results show CAR-T treatments are achieving improved patient survival rates for certain cancers.",
    },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate("/dashboard/forums")}
        className="flex items-center gap-2 text-blue-600 hover:underline mb-5"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Forums
      </button>

      {/* Question Card */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 mb-8">
        <div className="flex items-center gap-2 mb-2">
          <UserCircle className="w-6 h-6 text-blue-500" />
          <span className="text-gray-800 font-medium">{thread.author}</span>
        </div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          {thread.title}
        </h2>
        <p className="text-gray-700 mb-4">{thread.content}</p>

        <div className="mt-4 border-t border-gray-200 pt-3">
          <h4 className="text-sm font-semibold text-gray-800 mb-2">
            Replies ({thread.replies.length})
          </h4>

          {thread.replies.map((r) => (
            <div
              key={r.id}
              className="flex items-start gap-3 bg-gray-50 rounded-lg p-3 mb-2"
            >
              <UserCircle className="w-5 h-5 text-green-600 mt-1" />
              <div>
                <p className="text-gray-800 text-sm font-medium">{r.author}</p>
                <p className="text-gray-700 text-sm">{r.content}</p>
              </div>
            </div>
          ))}

          {/* Reply Form (for Researchers only later) */}
          <form onSubmit={handleAddReply} className="mt-4">
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Write a reply as a researcher..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              rows={3}
            />
            <button
              type="submit"
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Send className="w-4 h-4" /> Post Reply
            </button>
          </form>
        </div>
      </div>

      {/* Related AI Suggestions */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-blue-600" />
          Related Discussions
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {relatedPosts.map((post) => (
            <div
              key={post.id}
              className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition"
            >
              <h4 className="font-semibold text-gray-800 mb-1">{post.title}</h4>
              <p className="text-gray-600 text-sm mb-2">{post.snippet}</p>
              <button
                onClick={() => navigate(`/dashboard/forums/${post.id}`)}
                className="text-blue-600 text-sm hover:underline"
              >
                View Discussion →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ForumDetails;
