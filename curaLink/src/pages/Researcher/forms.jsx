// // import React, { useState } from "react";
// // import { MessageSquare, Send, UserCircle, Trash2 } from "lucide-react";

// // const ResearcherForums = () => {
// //   const [discussions, setDiscussions] = useState([
// //     {
// //       id: 1,
// //       title: "Advancements in CAR-T Therapy for Glioblastoma",
// //       content:
// //         "Let's discuss recent improvements in CAR-T cell delivery and tumor targeting for glioblastoma patients.",
// //       author: "Dr. Sarah Johnson (Oncology Researcher)",
// //       replies: [
// //         {
// //           id: 1,
// //           author: "Dr. Lee (Immunologist)",
// //           content:
// //             "Recent trials indicate improved CAR-T persistence when combined with checkpoint inhibitors.",
// //         },
// //       ],
// //     },
// //   ]);

// //   const [newDiscussion, setNewDiscussion] = useState({
// //     title: "",
// //     content: "",
// //   });
// //   const [replyText, setReplyText] = useState({});

// //   const handleAddDiscussion = (e) => {
// //     e.preventDefault();
// //     if (!newDiscussion.title || !newDiscussion.content) return;

// //     const newEntry = {
// //       id: Date.now(),
// //       title: newDiscussion.title,
// //       content: newDiscussion.content,
// //       author: "You (Researcher)",
// //       replies: [],
// //     };

// //     setDiscussions([newEntry, ...discussions]);
// //     setNewDiscussion({ title: "", content: "" });
// //   };

// //   const handleAddReply = (discussionId) => {
// //     if (!replyText[discussionId]) return;

// //     const updated = discussions.map((d) =>
// //       d.id === discussionId
// //         ? {
// //             ...d,
// //             replies: [
// //               ...d.replies,
// //               {
// //                 id: Date.now(),
// //                 author: "You (Researcher)",
// //                 content: replyText[discussionId],
// //               },
// //             ],
// //           }
// //         : d
// //     );
// //     setDiscussions(updated);
// //     setReplyText({ ...replyText, [discussionId]: "" });
// //   };

// //   const handleDeleteDiscussion = (id) => {
// //     setDiscussions(discussions.filter((d) => d.id !== id));
// //   };

// //   return (
// //     <div className="p-6 max-w-5xl mx-auto">
// //       {/* Header */}
// //       <div className="mb-8">
// //         <h2 className="text-2xl font-semibold text-gray-900">
// //           Researcher Community Forums
// //         </h2>
// //         <p className="text-gray-600 mt-2">
// //           Collaborate, ask research-related questions, and lead meaningful
// //           discussions within your research community.
// //         </p>
// //       </div>

// //       {/* Create New Discussion */}
// //       <form
// //         onSubmit={handleAddDiscussion}
// //         className="bg-white p-5 border border-gray-200 rounded-xl shadow-sm mb-8"
// //       >
// //         <h3 className="text-lg font-medium mb-3 text-gray-800">
// //           Start a Discussion
// //         </h3>
// //         <input
// //           type="text"
// //           placeholder="Enter discussion title"
// //           value={newDiscussion.title}
// //           onChange={(e) =>
// //             setNewDiscussion({ ...newDiscussion, title: e.target.value })
// //           }
// //           className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
// //         />
// //         <textarea
// //           placeholder="Describe your research topic or question..."
// //           value={newDiscussion.content}
// //           onChange={(e) =>
// //             setNewDiscussion({ ...newDiscussion, content: e.target.value })
// //           }
// //           className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
// //           rows={4}
// //         />
// //         <button
// //           type="submit"
// //           className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition"
// //         >
// //           <Send className="w-4 h-4" /> Post Discussion
// //         </button>
// //       </form>

// //       {/* Forum Discussions */}
// //       <div className="space-y-6">
// //         {discussions.map((discussion) => (
// //           <div
// //             key={discussion.id}
// //             className="bg-white border border-gray-200 rounded-xl shadow-sm p-5"
// //           >
// //             <div className="flex justify-between items-start mb-2">
// //               <div className="flex items-center gap-2">
// //                 <UserCircle className="w-6 h-6 text-indigo-500" />
// //                 <span className="text-gray-800 font-medium">
// //                   {discussion.author}
// //                 </span>
// //               </div>
// //               <button
// //                 onClick={() => handleDeleteDiscussion(discussion.id)}
// //                 className="text-gray-400 hover:text-red-500"
// //               >
// //                 <Trash2 className="w-5 h-5" />
// //               </button>
// //             </div>

// //             <h4 className="text-lg font-semibold text-gray-900 mb-2">
// //               {discussion.title}
// //             </h4>
// //             <p className="text-gray-700 mb-3">{discussion.content}</p>

// //             <div className="mt-3 border-t border-gray-200 pt-3">
// //               <h5 className="text-sm font-semibold text-gray-800 mb-2">
// //                 Replies
// //               </h5>
// //               {discussion.replies.length > 0 ? (
// //                 discussion.replies.map((reply) => (
// //                   <div
// //                     key={reply.id}
// //                     className="flex items-start gap-3 bg-gray-50 rounded-lg p-3 mb-2"
// //                   >
// //                     <UserCircle className="w-5 h-5 text-green-600 mt-1" />
// //                     <div>
// //                       <p className="text-gray-800 text-sm font-medium">
// //                         {reply.author}
// //                       </p>
// //                       <p className="text-gray-700 text-sm">{reply.content}</p>
// //                     </div>
// //                   </div>
// //                 ))
// //               ) : (
// //                 <p className="text-gray-500 text-sm italic">
// //                   No replies yet. Be the first to contribute.
// //                 </p>
// //               )}
// //             </div>

// //             {/* Add Reply */}
// //             <div className="flex items-center gap-2 mt-3">
// //               <input
// //                 type="text"
// //                 placeholder="Write a reply..."
// //                 value={replyText[discussion.id] || ""}
// //                 onChange={(e) =>
// //                   setReplyText({
// //                     ...replyText,
// //                     [discussion.id]: e.target.value,
// //                   })
// //                 }
// //                 className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
// //               />
// //               <button
// //                 type="button"
// //                 onClick={() => handleAddReply(discussion.id)}
// //                 className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition flex items-center gap-1"
// //               >
// //                 <Send className="w-4 h-4" />
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ResearcherForums;

// import React, { useState } from "react";
// import { MessageSquare, Send, UserCircle, Plus, Trash2 } from "lucide-react";

// const ResearcherForums = () => {
//   const [categories, setCategories] = useState([
//     "Oncology",
//     "Neurology",
//     "Immunology",
//     "AI in Medicine",
//     "Clinical Trials",
//   ]);
//   const [selectedCategory, setSelectedCategory] = useState("Oncology");
//   const [newCategory, setNewCategory] = useState("");

//   const [discussions, setDiscussions] = useState([
//     {
//       id: 1,
//       category: "Oncology",
//       title: "Advancements in CAR-T Therapy for Glioblastoma",
//       content:
//         "Let's discuss recent improvements in CAR-T cell delivery and tumor targeting for glioblastoma patients.",
//       author: "Dr. Sarah Johnson (Oncology Researcher)",
//       replies: [
//         {
//           id: 1,
//           author: "Dr. Lee (Immunologist)",
//           content:
//             "Recent trials indicate improved CAR-T persistence when combined with checkpoint inhibitors.",
//         },
//       ],
//     },
//   ]);

//   const [newDiscussion, setNewDiscussion] = useState({
//     title: "",
//     content: "",
//   });
//   const [replyText, setReplyText] = useState({});

//   // Add new community category
//   const handleAddCategory = () => {
//     if (!newCategory.trim()) return;
//     if (categories.includes(newCategory))
//       return alert("Category already exists!");
//     setCategories([...categories, newCategory]);
//     setSelectedCategory(newCategory);
//     setNewCategory("");
//   };

//   // Add a new discussion under the selected category
//   const handleAddDiscussion = (e) => {
//     e.preventDefault();
//     if (!newDiscussion.title || !newDiscussion.content) return;

//     const newEntry = {
//       id: Date.now(),
//       category: selectedCategory,
//       title: newDiscussion.title,
//       content: newDiscussion.content,
//       author: "You (Researcher)",
//       replies: [],
//     };

//     setDiscussions([newEntry, ...discussions]);
//     setNewDiscussion({ title: "", content: "" });
//   };

//   // Add a reply to a discussion
//   const handleAddReply = (discussionId) => {
//     if (!replyText[discussionId]) return;

//     const updated = discussions.map((d) =>
//       d.id === discussionId
//         ? {
//             ...d,
//             replies: [
//               ...d.replies,
//               {
//                 id: Date.now(),
//                 author: "You (Researcher)",
//                 content: replyText[discussionId],
//               },
//             ],
//           }
//         : d
//     );
//     setDiscussions(updated);
//     setReplyText({ ...replyText, [discussionId]: "" });
//   };

//   // Delete a discussion
//   const handleDeleteDiscussion = (id) => {
//     setDiscussions(discussions.filter((d) => d.id !== id));
//   };

//   const filteredDiscussions = discussions.filter(
//     (d) => d.category === selectedCategory
//   );

//   return (
//     <div className="p-6 max-w-6xl mx-auto">
//       {/* Header */}
//       <div className="mb-8">
//         <h2 className="text-2xl font-semibold text-gray-900">
//           Researcher Community Forums
//         </h2>
//         <p className="text-gray-600 mt-2">
//           Create and join discussions within your field of expertise.
//           Collaborate and share insights with fellow researchers.
//         </p>
//       </div>

//       {/* Categories Section */}
//       <div className="mb-8">
//         <h3 className="text-lg font-medium text-gray-800 mb-3">
//           Research Communities
//         </h3>

//         <div className="flex flex-wrap gap-2 mb-4">
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => setSelectedCategory(cat)}
//               className={`px-4 py-2 rounded-full border-2 text-sm transition-all ${
//                 selectedCategory === cat
//                   ? "bg-indigo-600 text-white border-indigo-600"
//                   : "border-gray-300 text-gray-700 hover:border-indigo-400"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         {/* Add New Community */}
//         <div className="flex gap-2 mt-3">
//           <input
//             type="text"
//             placeholder="Add new community (e.g., Gene Therapy)"
//             value={newCategory}
//             onChange={(e) => setNewCategory(e.target.value)}
//             className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
//           />
//           <button
//             onClick={handleAddCategory}
//             className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
//           >
//             <Plus className="w-4 h-4" /> Add
//           </button>
//         </div>
//       </div>

//       {/* New Discussion Form */}
//       <form
//         onSubmit={handleAddDiscussion}
//         className="bg-white p-5 border border-gray-200 rounded-xl shadow-sm mb-8"
//       >
//         <h3 className="text-lg font-medium mb-3 text-gray-800">
//           Start a Discussion in{" "}
//           <span className="text-indigo-600">{selectedCategory}</span>
//         </h3>
//         <input
//           type="text"
//           placeholder="Enter discussion title"
//           value={newDiscussion.title}
//           onChange={(e) =>
//             setNewDiscussion({ ...newDiscussion, title: e.target.value })
//           }
//           className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
//         />
//         <textarea
//           placeholder="Describe your research topic or question..."
//           value={newDiscussion.content}
//           onChange={(e) =>
//             setNewDiscussion({ ...newDiscussion, content: e.target.value })
//           }
//           className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
//           rows={4}
//         />
//         <button
//           type="submit"
//           className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition"
//         >
//           <Send className="w-4 h-4" /> Post Discussion
//         </button>
//       </form>

//       {/* Discussions List */}
//       <div className="space-y-6">
//         {filteredDiscussions.length > 0 ? (
//           filteredDiscussions.map((discussion) => (
//             <div
//               key={discussion.id}
//               className="bg-white border border-gray-200 rounded-xl shadow-sm p-5"
//             >
//               <div className="flex justify-between items-start mb-2">
//                 <div className="flex items-center gap-2">
//                   <UserCircle className="w-6 h-6 text-indigo-500" />
//                   <span className="text-gray-800 font-medium">
//                     {discussion.author}
//                   </span>
//                 </div>
//                 <button
//                   onClick={() => handleDeleteDiscussion(discussion.id)}
//                   className="text-gray-400 hover:text-red-500"
//                 >
//                   <Trash2 className="w-5 h-5" />
//                 </button>
//               </div>

//               <h4 className="text-lg font-semibold text-gray-900 mb-2">
//                 {discussion.title}
//               </h4>
//               <p className="text-gray-700 mb-3">{discussion.content}</p>

//               <div className="mt-3 border-t border-gray-200 pt-3">
//                 <h5 className="text-sm font-semibold text-gray-800 mb-2">
//                   Replies
//                 </h5>
//                 {discussion.replies.length > 0 ? (
//                   discussion.replies.map((reply) => (
//                     <div
//                       key={reply.id}
//                       className="flex items-start gap-3 bg-gray-50 rounded-lg p-3 mb-2"
//                     >
//                       <UserCircle className="w-5 h-5 text-green-600 mt-1" />
//                       <div>
//                         <p className="text-gray-800 text-sm font-medium">
//                           {reply.author}
//                         </p>
//                         <p className="text-gray-700 text-sm">{reply.content}</p>
//                       </div>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="text-gray-500 text-sm italic">
//                     No replies yet. Be the first to contribute.
//                   </p>
//                 )}
//               </div>

//               {/* Reply Input */}
//               <div className="flex items-center gap-2 mt-3">
//                 <input
//                   type="text"
//                   placeholder="Write a reply..."
//                   value={replyText[discussion.id] || ""}
//                   onChange={(e) =>
//                     setReplyText({
//                       ...replyText,
//                       [discussion.id]: e.target.value,
//                     })
//                   }
//                   className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => handleAddReply(discussion.id)}
//                   className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition flex items-center gap-1"
//                 >
//                   <Send className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-gray-500 italic">
//             No discussions yet in {selectedCategory}. Start one above!
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ResearcherForums;

import React, { useState } from "react";
import {
  MessageSquare,
  Send,
  UserCircle,
  Plus,
  Trash2,
  Reply,
} from "lucide-react";

const ResearcherForums = () => {
  const [forums, setForums] = useState([
    {
      id: 1,
      name: "Cancer Research Discussions",
      description:
        "Explore latest insights in oncology, immunotherapy, and trials.",
      posts: [
        {
          id: 101,
          title: "Novel biomarkers for lung cancer response?",
          author: "Dr. Arjun Mehta",
          content:
            "Has anyone identified reliable early biomarkers predicting immunotherapy response in NSCLC?",
          replies: [
            {
              id: 1,
              author: "Dr. Lee",
              content:
                "Check out the recent Nature Medicine paper on PD-L1 expression and ctDNA tracking—it’s promising.",
            },
          ],
        },
      ],
    },
  ]);

  const [newForum, setNewForum] = useState({ name: "", description: "" });
  const [selectedForum, setSelectedForum] = useState(forums[0]);
  const [newPost, setNewPost] = useState({ title: "", content: "" });
  const [replyInputs, setReplyInputs] = useState({}); // { postId: "reply text" }

  // Create new forum
  const handleCreateForum = (e) => {
    e.preventDefault();
    if (!newForum.name.trim()) return;
    const newF = {
      id: Date.now(),
      name: newForum.name,
      description: newForum.description,
      posts: [],
    };
    setForums([newF, ...forums]);
    setNewForum({ name: "", description: "" });
  };

  // Create a new post
  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.content.trim()) return;

    const post = {
      id: Date.now(),
      title: newPost.title,
      content: newPost.content,
      author: "You (Researcher)",
      replies: [],
    };

    const updatedForums = forums.map((f) =>
      f.id === selectedForum.id ? { ...f, posts: [post, ...f.posts] } : f
    );

    setForums(updatedForums);
    setSelectedForum({
      ...selectedForum,
      posts: [post, ...selectedForum.posts],
    });
    setNewPost({ title: "", content: "" });
  };

  // Delete forum
  const handleDeleteForum = (id) => {
    setForums(forums.filter((f) => f.id !== id));
    if (selectedForum?.id === id) setSelectedForum(null);
  };

  // Submit a reply
  const handleReplySubmit = (postId) => {
    const replyText = replyInputs[postId]?.trim();
    if (!replyText) return;

    const newReply = {
      id: Date.now(),
      author: "You (Researcher)",
      content: replyText,
    };

    const updatedForums = forums.map((f) =>
      f.id === selectedForum.id
        ? {
            ...f,
            posts: f.posts.map((p) =>
              p.id === postId ? { ...p, replies: [...p.replies, newReply] } : p
            ),
          }
        : f
    );

    setForums(updatedForums);
    setSelectedForum({
      ...selectedForum,
      posts: selectedForum.posts.map((p) =>
        p.id === postId ? { ...p, replies: [...p.replies, newReply] } : p
      ),
    });
    setReplyInputs({ ...replyInputs, [postId]: "" });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto grid md:grid-cols-[260px_1fr] gap-6">
      {/* Sidebar */}
      <aside className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 h-fit">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Research Communities
        </h3>
        <div className="space-y-2">
          {forums.map((forum) => (
            <div
              key={forum.id}
              onClick={() => setSelectedForum(forum)}
              className={`p-3 rounded-lg cursor-pointer transition ${
                selectedForum?.id === forum.id
                  ? "bg-blue-50 border border-blue-400"
                  : "hover:bg-gray-50 border border-transparent"
              }`}
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-gray-800">
                  {forum.name}
                </h4>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteForum(forum.id);
                  }}
                  className="text-gray-400 hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                {forum.description}
              </p>
            </div>
          ))}
        </div>

        {/* Create new community */}
        <form
          onSubmit={handleCreateForum}
          className="mt-5 border-t border-gray-200 pt-4"
        >
          <h4 className="text-sm font-semibold mb-2">Create New Community</h4>
          <input
            type="text"
            placeholder="Community name"
            value={newForum.name}
            onChange={(e) => setNewForum({ ...newForum, name: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-2 py-1 mb-2 focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Short description"
            value={newForum.description}
            onChange={(e) =>
              setNewForum({ ...newForum, description: e.target.value })
            }
            className="w-full border border-gray-300 rounded-lg px-2 py-1 mb-2 focus:ring-2 focus:ring-blue-500"
            rows={2}
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4" /> Create
          </button>
        </form>
      </aside>

      {/* Main Forum Section */}
      <main className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
        {selectedForum ? (
          <>
            <div className="border-b border-gray-200 pb-4 mb-5">
              <h2 className="text-xl font-semibold text-gray-900">
                {selectedForum.name}
              </h2>
              <p className="text-gray-600 mt-1">{selectedForum.description}</p>
            </div>

            {/* New Discussion */}
            <form
              onSubmit={handlePostSubmit}
              className="bg-gray-50 p-4 rounded-xl mb-6"
            >
              <h3 className="text-lg font-medium mb-3 text-gray-800">
                Start a Discussion
              </h3>
              <input
                type="text"
                placeholder="Discussion Title"
                value={newPost.title}
                onChange={(e) =>
                  setNewPost({ ...newPost, title: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <textarea
                placeholder="Write your question or insight..."
                value={newPost.content}
                onChange={(e) =>
                  setNewPost({ ...newPost, content: e.target.value })
                }
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <button
                type="submit"
                className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                <Send className="w-4 h-4" /> Post
              </button>
            </form>

            {/* Discussions */}
            <div className="space-y-6">
              {selectedForum.posts.length > 0 ? (
                selectedForum.posts.map((post) => (
                  <div
                    key={post.id}
                    className="border border-gray-200 rounded-xl p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <UserCircle className="w-6 h-6 text-blue-500" />
                      <span className="text-gray-800 font-medium">
                        {post.author}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {post.title}
                    </h4>
                    <p className="text-gray-700 mb-3">{post.content}</p>

                    {/* Replies */}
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
                              <p className="text-gray-700 text-sm">
                                {reply.content}
                              </p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm italic">
                          No replies yet.
                        </p>
                      )}

                      {/* Reply Box */}
                      <div className="flex items-center gap-2 mt-3">
                        <input
                          type="text"
                          placeholder="Write a reply..."
                          value={replyInputs[post.id] || ""}
                          onChange={(e) =>
                            setReplyInputs({
                              ...replyInputs,
                              [post.id]: e.target.value,
                            })
                          }
                          className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                          onClick={() => handleReplySubmit(post.id)}
                          className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition"
                        >
                          <Reply className="w-4 h-4" /> Reply
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center italic">
                  No discussions yet. Start one above!
                </p>
              )}
            </div>
          </>
        ) : (
          <p className="text-gray-500 text-center">
            Select a community from the left or create a new one.
          </p>
        )}
      </main>
    </div>
  );
};

export default ResearcherForums;
