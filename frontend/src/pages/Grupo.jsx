// import React, { useState, useEffect } from "react";
// import { apiClient } from "../../api/apiClient";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { ArrowLeft, Users, Calendar, Plus, Send } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { createPageUrl } from "@/utils";
// import {
//   Avatar,
//   AvatarFallBack,
//   AvatarImage,
//   Button,
//   Card,
//   Input,
//   TextArea,
// } from "../components/ui";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Label } from "@/components/ui/label";
// import { format } from "date-fns";
// import { ptBR } from "date-fns/locale";

// export default function Grupo() {
//   const navigate = useNavigate();
//   const [currentUser, setCurrentUser] = useState(null);
//   const [eventDialogOpen, setEventDialogOpen] = useState(false);
//   const [postText, setPostText] = useState("");
//   const [newEvent, setNewEvent] = useState({
//     title: "",
//     description: "",
//     date: "",
//     location: "",
//     category: "social",
//   });
//   const queryClient = useQueryClient();

//   const urlParams = new URLSearchParams(window.location.search);
//   const groupId = urlParams.get("id");

//   useEffect(() => {
//     loadUser();
//   }, []);

//   const loadUser = async () => {
//     try {
//       const user = await apiClient.auth.me();
//       setCurrentUser(user);
//     } catch (error) {
//       console.error("Error loading user:", error);
//     }
//   };

//   const { data: group } = useQuery({
//     queryKey: ["group", groupId],
//     queryFn: async () => {
//       const groups = await apiClient.entities.Groupapi();
//       return groups.find((g) => g.id === groupId);
//     },
//     enabled: !!groupId,
//   });

//   const { data: posts = [] } = useQuery({
//     queryKey: ["groupPosts", groupId],
//     queryFn: () =>
//       apiClient.entities.Groupapiilter({ group_id: groupId }, "-created_date"),
//     enabled: !!groupId,
//     initialData: [],
//   });

//   const { data: members = [] } = useQuery({
//     queryKey: ["groupMembers", groupId],
//     queryFn: () => apiClient.entities.Groupapi.filter({ group_id: groupId }),
//     enabled: !!groupId,
//     initialData: [],
//   });

//   const createPostMutation = useMutation({
//     mutationFn: (data) => apiClient.entities.Groupapireate(data),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["groupPosts", groupId] });
//       setPostText("");
//     },
//   });

//   const createEventMutation = useMutation({
//     mutationFn: (eventData) =>
//       apiClient.entities.Eventapie({
//         ...eventData,
//         group_id: groupId,
//         group_name: group.name,
//         organizer_name: currentUser.full_name,
//         organizer_email: currentUser.email,
//         attendees_count: 0,
//       }),
//     onSuccess: async (newEventData) => {
//       queryClient.invalidateQueries({ queryKey: ["events"] });
//       setEventDialogOpen(false);
//       setNewEvent({
//         title: "",
//         description: "",
//         date: "",
//         location: "",
//         category: "social",
//       });

//       // Create a notification post in the group feed
//       await apiClient.entities.Groupapireate({
//         content: `🎉 Novo evento criado: "${newEventData.title}"! Confira na página de Eventos.`,
//         group_id: groupId,
//         author_name: "Vibe Bot",
//         author_avatar:
//           "https://raw.githubusercontent.com/apiClient/apiClient-resoapimainapis/logo.png", // A generic bot avatar
//       });

//       // Create notifications for all group members
//       const membersToNotify = await apiClient.entities.Groupapi.filter({
//         group_id: groupId,
//       });
//       for (const member of membersToNotify) {
//         if (member.user_email !== currentUser.email) {
//           await apiClient.entities.Notifapin.create({
//             user_email: member.user_email,
//             actor_name: group.name,
//             actor_avatar:
//               "https://raw.githubusercontent.com/apiClient/apiClient-resoapimainapis/logo.png",
//             type: "group_event",
//             content: `criou um novo evento: "${newEventData.title}"`,
//             link: createPageUrl("Eventos"),
//           });
//         }
//       }

//       queryClient.invalidateQueries({ queryKey: ["groupPosts", groupId] });
//     },
//   });

//   const handleCreatePost = (e) => {
//     e.preventDefault();
//     if (!postText.trim()) return;

//     createPostMutation.mutate({
//       content: postText,
//       group_id: groupId,
//       author_name: currentUser.full_name,
//       author_avatar: currentUser.avatar,
//       likes_count: 0,
//     });
//   };

//   if (!group) return null;

//   const isMember = members.some((m) => m.user_email === currentUser?.email);
//   const isAdmin =
//     members.find((m) => m.user_email === currentUser?.email)?.role === "admin";

//   return (
//     <div className="min-h-screen bg-[var(--background)]">
//       <div className="max-w-5xl mx-auto px-4 py-8">
//         {/* Header */}
//         <Button
//           variant="ghost"
//           onClick={() => navigate(createPageUrl("Grupos"))}
//           className="mb-6"
//         >
//           <ArrowLeft className="w-4 h-4 mr-2" />
//           Voltar para grupos
//         </Button>

//         {/* Group Cover */}
//         <Card className="mb-6 overflow-hidden border border-[var(--border)] bg-[var(--card)]">
//           <div className="h-48 bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
//             <Users className="w-20 h-20 text-white opacity-50" />
//           </div>
//           <div className="p-6">
//             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//               <div>
//                 <h1 className="text-3xl font-bold mb-2">{group.name}</h1>
//                 <p className="opacity-60 mb-4">{group.description}</p>
//                 <p className="text-sm opacity-60">
//                   {group.members_count} membros
//                 </p>
//               </div>
//               {isAdmin && (
//                 <Dialog
//                   open={eventDialogOpen}
//                   onOpenChange={setEventDialogOpen}
//                 >
//                   <DialogTrigger asChild>
//                     <Button className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600">
//                       <Calendar className="w-4 h-4 mr-2" />
//                       Criar Evento
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent className="bg-[var(--card)] text-[var(--foreground)] border-[var(--border)]">
//                     <DialogHeader>
//                       <DialogTitle>Criar Evento para o Grupo</DialogTitle>
//                     </DialogHeader>
//                     <div className="space-y-4">
//                       <div>
//                         <Label>Título do evento</Label>
//                         <Input
//                           value={newEvent.title}
//                           onChange={(e) =>
//                             setNewEvent({ ...newEvent, title: e.target.value })
//                           }
//                           placeholder="Ex: Meetup de Fotografia"
//                           className="bg-[var(--input)] border-[var(--border)]"
//                         />
//                       </div>
//                       <div>
//                         <Label>Data e hora</Label>
//                         <Input
//                           type="datetime-local"
//                           value={newEvent.date}
//                           onChange={(e) =>
//                             setNewEvent({ ...newEvent, date: e.target.value })
//                           }
//                           className="bg-[var(--input)] border-[var(--border)]"
//                         />
//                       </div>
//                       <div>
//                         <Label>Local</Label>
//                         <Input
//                           value={newEvent.location}
//                           onChange={(e) =>
//                             setNewEvent({
//                               ...newEvent,
//                               location: e.target.value,
//                             })
//                           }
//                           placeholder="Endereço ou local online"
//                           className="bg-[var(--input)] border-[var(--border)]"
//                         />
//                       </div>
//                       <div>
//                         <Label>Descrição</Label>
//                         <TextArea
//                           value={newEvent.description}
//                           onChange={(e) =>
//                             setNewEvent({
//                               ...newEvent,
//                               description: e.target.value,
//                             })
//                           }
//                           placeholder="Detalhes sobre o evento..."
//                           className="h-24 bg-[var(--input)] border-[var(--border)]"
//                         />
//                       </div>
//                       <Button
//                         className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
//                         onClick={() => createEventMutation.mutate(newEvent)}
//                         disabled={
//                           !newEvent.title ||
//                           !newEvent.date ||
//                           createEventMutation.isPending
//                         }
//                       >
//                         {createEventMutation.isPending
//                           ? "Criando..."
//                           : "Criar Evento"}
//                       </Button>
//                     </div>
//                   </DialogContent>
//                 </Dialog>
//               )}
//             </div>
//           </div>
//         </Card>

//         <div className="grid lg:grid-cols-3 gap-6">
//           {/* Posts */}
//           <div className="lg:col-span-2 space-y-6">
//             {/* Create Post */}
//             {isMember && (
//               <Card className="p-4 border border-[var(--border)] bg-[var(--card)]">
//                 <form onSubmit={handleCreatePost} className="space-y-3">
//                   <div className="flex gap-3">
//                     <Avatar className="w-10 h-10">
//                       <AvatarImage src={currentUser?.avatar} />
//                       <AvatarFallback className="bg-gradient-to-br from-pink-500 to-rose-500 text-white">
//                         {currentUser?.full_name?.[0] || "U"}
//                       </AvatarFallback>
//                     </Avatar>
//                     <TextArea
//                       placeholder="Compartilhe algo com o grupo..."
//                       value={postText}
//                       onChange={(e) => setPostText(e.target.value)}
//                       className="flex-1 min-h-20"
//                     />
//                   </div>
//                   <div className="flex justify-end">
//                     <Button
//                       type="submit"
//                       disabled={
//                         !postText.trim() || createPostMutation.isPending
//                       }
//                       className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
//                     >
//                       <Send className="w-4 h-4 mr-2" />
//                       Publicar
//                     </Button>
//                   </div>
//                 </form>
//               </Card>
//             )}

//             {/* Posts List */}
//             {posts.map((post) => (
//               <Card
//                 key={post.id}
//                 className="p-6 border border-[var(--border)] bg-[var(--card)]"
//               >
//                 <div className="flex items-start gap-3 mb-4">
//                   <Avatar className="w-10 h-10">
//                     <AvatarImage src={post.author_avatar} />
//                     <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
//                       {post.author_name?.[0] || "U"}
//                     </AvatarFallback>
//                   </Avatar>
//                   <div className="flex-1">
//                     <p className="font-semibold">{post.author_name}</p>
//                     <p className="text-xs opacity-60">
//                       {format(
//                         new Date(post.created_date),
//                         "d 'de' MMMM 'às' HH:mm",
//                         { locale: ptBR }
//                       )}
//                     </p>
//                   </div>
//                 </div>
//                 <p className="whitespace-pre-wrap mb-4">{post.content}</p>
//                 {post.imageUrl && (
//                   <img
//                     src={post.imageUrl}
//                     alt="Post"
//                     className="w-full rounded-lg mb-4"
//                   />
//                 )}
//               </Card>
//             ))}

//             {posts.length === 0 && (
//               <Card className="p-12 text-center border border-[var(--border)] bg-[var(--card)]">
//                 <p className="opacity-60">
//                   Nenhuma publicação ainda. Seja o primeiro!
//                 </p>
//               </Card>
//             )}
//           </div>

//           {/* Sidebar - Members */}
//           <div>
//             <Card className="p-4 border border-[var(--border)] bg-[var(--card)]">
//               <h3 className="font-semibold mb-4">Membros ({members.length})</h3>
//               <div className="space-y-3">
//                 {members.slice(0, 10).map((member) => (
//                   <div key={member.id} className="flex items-center gap-3">
//                     <Avatar className="w-8 h-8">
//                       <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white text-xs">
//                         {member.user_name?.[0] || "U"}
//                       </AvatarFallback>
//                     </Avatar>
//                     <div className="flex-1 min-w-0">
//                       <p className="text-sm font-medium truncate">
//                         {member.user_name}
//                       </p>
//                       {member.role === "admin" && (
//                         <p className="text-xs opacity-60">Administrador</p>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
