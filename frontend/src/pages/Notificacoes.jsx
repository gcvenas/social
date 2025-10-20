// import React, { useEffect, useState } from "react";
// import { apiClient } from "../../api/apiClient";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { Link } from "react-router-dom";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Card, Skeleton } from "../components/ui";
// import {
//   Bell,
//   Heart,
//   MessageCircle,
//   UserPlus,
//   Calendar,
//   PlusSquare,
// } from "lucide-react";
// import { formatDistanceToNow } from "date-fns";
// import { ptBR } from "date-fns/locale";

// const iconMap = {
//   like: <Heart className="w-5 h-5 text-pink-500" />,
//   comment: <MessageCircle className="w-5 h-5 text-blue-500" />,
//   follow: <UserPlus className="w-5 h-5 text-green-500" />,
//   group_event: <Calendar className="w-5 h-5 text-purple-500" />,
//   new_post: <PlusSquare className="w-5 h-5 text-orange-500" />,
// };

// export default function Notificacoes() {
//   const [currentUser, setCurrentUser] = useState(null);
//   const queryClient = useQueryClient();

//   useEffect(() => {
//     const loadUser = async () => {
//       try {
//         const user = await apiClient.auth.me();
//         apietCurrentUser(user);
//       } catch (error) {
//         console.error("Error loading user:", error);
//       }
//     };
//     loadUser();
//   }, []);

//   const { data: notifications = [], isLoading } = useQuery({
//     queryKey: ["notifications", currentUser?.email],
//     queryFn: () =>
//       apiClient.entities.Notifapin.filter(
//         { user_email: currentUser.email },
//         "-created_date"
//       ),
//     enabled: !!currentUser,
//   });

//   const markAsReadMutation = useMutation({
//     mutationFn: async (notificationIds) => {
//       for (const id of notificationIds) {
//         await apiClient.entities.Notifapin.update(id, { is_read: true });
//       }
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["notifications"] });
//       queryClient.invalidateQueries({ queryKey: ["unreadNotifications"] });
//     },
//   });

//   useEffect(() => {
//     if (notifications.length > 0) {
//       const unreadIds = notifications
//         .filter((n) => !n.is_read)
//         .map((n) => n.id);
//       if (unreadIds.length > 0) {
//         // Mark as read after a short delay to allow user to see them
//         const timer = setTimeout(() => {
//           markAsReadMutation.mutate(unreadIds);
//         }, 3000);
//         return () => clearTimeout(timer);
//       }
//     }
//   }, [notifications]);

//   return (
//     <div className="min-h-screen bg-[var(--background)]">
//       <div className="max-w-3xl mx-auto px-4 py-8">
//         <h1 className="text-3xl font-bold mb-8">Notificações</h1>

//         <Card className="border border-[var(--border)] bg-[var(--card)]">
//           {isLoading ? (
//             <div className="space-y-4 p-6">
//               {[...Array(5)].map((_, i) => (
//                 <div key={i} className="flex items-center gap-4">
//                   <Skeleton className="w-12 h-12 rounded-full" />
//                   <div className="flex-1 space-y-2">
//                     <Skeleton className="h-4 w-3/4" />
//                     <Skeleton className="h-3 w-1/4" />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : notifications.length === 0 ? (
//             <div className="text-center p-12">
//               <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
//                 <Bell className="w-8 h-8 text-gray-400" />
//               </div>
//               <h3 className="text-xl font-bold mb-2">
//                 Nenhuma notificação ainda
//               </h3>
//               <p className="opacity-60">Suas atualizações aparecerão aqui.</p>
//             </div>
//           ) : (
//             <div>
//               {notifications.map((notification) => (
//                 <Link
//                   key={notification.id}
//                   to={notification.link || "#"}
//                   className={`block p-4 border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--secondary)] transition-colors ${
//                     !notification.is_read ? "bg-pink-500/10" : ""
//                   }`}
//                 >
//                   <div className="flex items-start gap-4">
//                     <div className="relative">
//                       <Avatar className="w-12 h-12">
//                         <AvatarImage src={notification.actor_avatar} />
//                         <AvatarFallback className="bg-gradient-to-br from-pink-500 to-rose-500 text-white">
//                           {notification.actor_name?.[0] || "?"}
//                         </AvatarFallback>
//                       </Avatar>
//                       <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[var(--card)] rounded-full flex items-center justify-center">
//                         {iconMap[notification.type]}
//                       </div>
//                     </div>
//                     <div className="flex-1">
//                       <p className="mb-1">
//                         <span className="font-semibold">
//                           {notification.actor_name}
//                         </span>{" "}
//                         {notification.content}
//                       </p>
//                       <p className="text-xs opacity-60">
//                         {formatDistanceToNow(
//                           new Date(notification.created_date),
//                           { locale: ptBR, addSuffix: true }
//                         )}
//                       </p>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           )}
//         </Card>
//       </div>
//     </div>
//   );
// }
