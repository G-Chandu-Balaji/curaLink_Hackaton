import React, { useState } from "react";
import { MessageSquare, Send, UserCircle } from "lucide-react";

const Forums = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "New Treatment Options for Glioma",
      content:
        "Are there any promising therapies or trials for high-grade glioma patients in 2025?",
      author: "John Doe (Patient)",
      replies: [
        {
          id: 1,
          author: "Dr. Smith (Researcher)",
          content:
            "Yes, there are new CAR-T cell therapy trials currently recruiting for glioma at Mayo Clinic.",
        },
      ],
    },
  ]);

  const [newPost, setNewPost] = useState({ title: "", content: "" });

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) return;

    const newEntry = {
      id: Date.now(),
      title: newPost.title,
      content: newPost.content,
      author: "You (Patient)",
      replies: [],
    };

    setPosts([newEntry, ...posts]);
    setNewPost({ title: "", content: "" });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900">
          Community Forums
        </h2>
        <p className="text-gray-600 mt-2">
          Ask your health-related questions. Researchers will respond to help
          guide you.
        </p>
      </div>

      {/* Post Form */}
      <form
        onSubmit={handlePostSubmit}
        className="bg-white p-5 border border-gray-200 rounded-xl shadow-sm mb-8"
      >
        <h3 className="text-lg font-medium mb-3 text-gray-800">
          Ask a Question
        </h3>
        <input
          type="text"
          placeholder="Enter your question title"
          value={newPost.title}
          onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <textarea
          placeholder="Describe your question or issue..."
          value={newPost.content}
          onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          rows={4}
        />
        <button
          type="submit"
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Send className="w-4 h-4" /> Post Question
        </button>
      </form>

      {/* Forum Posts */}
      <div className="space-y-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white border border-gray-200 rounded-xl shadow-sm p-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <UserCircle className="w-6 h-6 text-blue-500" />
              <span className="text-gray-800 font-medium">{post.author}</span>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">
              {post.title}
            </h4>
            <p className="text-gray-700 mb-3">{post.content}</p>

            <div className="mt-3 border-t border-gray-200 pt-3">
              <h5 className="text-sm font-semibold text-gray-800 mb-2">
                Replies
              </h5>
              {post.replies.length > 0 ? (
                post.replies.map((reply) => (
                  <div
                    key={reply.id}
                    className="flex items-start gap-3 bg-gray-50 rounded-lg p-3 mb-2"
                  >
                    <UserCircle className="w-5 h-5 text-green-600 mt-1" />
                    <div>
                      <p className="text-gray-800 text-sm font-medium">
                        {reply.author}
                      </p>
                      <p className="text-gray-700 text-sm">{reply.content}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm italic">
                  No replies yet. Waiting for researchers to respond.
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forums;
