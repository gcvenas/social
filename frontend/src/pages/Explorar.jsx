// import React, { useState, useEffect } from "react";
// import { apiClient } from "../../api/apiClient";
// import { useQuery } from "@tanstack/react-query";
// import { Input, Card, Skeleton } from "../components/ui";
// import { Search, TrendingUp, Heart, MessageCircle } from "lucide-react";
// import PostDetailModal from "../components/Feed/PostDetailModal";

// export default function Explorar() {
//   const [currentUser, setCurrentUser] = useState(null);
//   const [selectedPost, setSelectedPost] = useState(null);

//   useEffect(() => {
//     const loadUser = async () => {
//       try {
//         const user = await apiClient.auth.me();
//         setCurrentUser(user);
//       } catch (error) {
//         console.error("Error loading user:", error);
//       }
//     };
//     loadUser();
//   }, []);

//   const { data: posts = [], isLoading } = useQuery({
//     queryKey: ["explorePosts"],
//     queryFn: () => apiClient.entities.Post.list("-created_date", 100), // Fetch more to ensure we have enough media posts
//     initialData: [],
//   });

//   const mediaPosts = posts.filter((post) => post.imageUrl || post.videoUrl);

//   return (
//     <>
//       <div className="min-h-screen bg-[var(--background)]">
//         <div className="max-w-7xl mx-auto px-4 py-8">
//           {/* Search Bar */}
//           <Card className="p-4 mb-8 border border-[var(--border)] bg-[var(--card)]">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 opacity-40" />
//               <Input
//                 placeholder="Pesquisar usuários, hashtags e lugares..."
//                 className="pl-10 bg-[var(--secondary)] border-0"
//               />
//             </div>
//           </Card>

//           {/* Trending Section */}
//           <div className="mb-8">
//             <div className="flex items-center gap-2 mb-4">
//               <TrendingUp className="w-5 h-5 text-pink-500" />
//               <h2 className="text-xl font-bold">Em alta</h2>
//             </div>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//               {["#viagem", "#fotografia", "#arte", "#natureza"].map((tag) => (
//                 <Card
//                   key={tag}
//                   className="p-4 text-center border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--secondary)] cursor-pointer transition-colors"
//                 >
//                   <p className="font-bold text-lg text-pink-500">{tag}</p>
//                   <p className="text-sm opacity-60">Em alta hoje</p>
//                 </Card>
//               ))}
//             </div>
//           </div>

//           {/* Posts Grid */}
//           <div>
//             <h2 className="text-xl font-bold mb-4">Explorar publicações</h2>
//             {isLoading ? (
//               <div className="grid grid-cols-3 gap-1">
//                 {[...Array(12)].map((_, i) => (
//                   <Skeleton key={i} className="aspect-square" />
//                 ))}
//               </div>
//             ) : (
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
//                 {mediaPosts.map((post) => (
//                   <div
//                     key={post.id}
//                     onClick={() => setSelectedPost(post)}
//                     className="aspect-square relative group cursor-pointer overflow-hidden rounded-sm"
//                   >
//                     <img
//                       src={post.imageUrl || post.videoUrl} // Assuming video posts will have a thumbnail as imageUrl
//                       alt={post.caption || "Post media"}
//                       className="w-full h-full object-cover transition-transform group-hover:scale-110"
//                     />
//                     <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white">
//                       <div className="flex items-center gap-2">
//                         <Heart className="w-5 h-5" fill="white" />
//                         <span className="font-semibold">
//                           {post.likes_count || 0}
//                         </span>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <MessageCircle className="w-5 h-5" fill="white" />
//                         <span className="font-semibold">
//                           {post.comments_count || 0}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//       {selectedPost && (
//         <PostDetailModal
//           post={selectedPost}
//           currentUser={currentUser}
//           isOpen={!!selectedPost}
//           onClose={() => setSelectedPost(null)}
//         />
//       )}
//     </>
//   );
// }
