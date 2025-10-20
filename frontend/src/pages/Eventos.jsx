// import React, { useState, useEffect } from "react";
// import { apiClient } from "../../api/apiClient";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { Calendar, MapPin, Users, Clock, Search, Check } from "lucide-react";
// import { format, formatDistanceToNow } from "date-fns";
// import { ptBR } from "date-fns/locale";
// import {
//   Badge,
//   Button,
//   Card,
//   Input,
//   Tabs,
//   TabsContent,
//   TabsList,
//   TabsTrigger,
// } from "../components/ui";

// const categoryColors = {
//   tecnologia: "bg-blue-100 text-blue-800",
//   esportes: "bg-green-100 text-green-800",
//   música: "bg-purple-100 text-purple-800",
//   arte: "bg-pink-100 text-pink-800",
//   negócios: "bg-orange-100 text-orange-800",
//   educação: "bg-cyan-100 text-cyan-800",
//   jogos: "bg-indigo-100 text-indigo-800",
//   social: "bg-yellow-100 text-yellow-800",
//   outro: "bg-gray-100 text-gray-800",
// };

// function Eventos() {
//   const [currentUser, setCurrentUser] = useState(null);
//   const [activeTab, setActiveTab] = useState("all");
//   const queryClient = useQueryClient();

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

//   const { data: events = [], isLoading } = useQuery({
//     queryKey: ["events"],
//     queryFn: () => apiClient.entities.Event.list("-date"),
//     initialData: [],
//   });

//   const { data: myAttendances = [] } = useQuery({
//     queryKey: ["myAttendances", currentUser?.email],
//     queryFn: () =>
//       apiClient.entities.EventAttendee.filter({
//         user_email: currentUser.email,
//       }),
//     enabled: !!currentUser,
//     initialData: [],
//   });

//   const attendEventMutation = useMutation({
//     mutationFn: (eventId) =>
//       apiClient.entities.EventAttendee.create({
//         event_id: eventId,
//         user_email: currentUser.email,
//         user_name: currentUser.full_name,
//         status: "confirmado",
//       }),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["myAttendances"] });
//       queryClient.invalidateQueries({ queryKey: ["events"] });
//     },
//   });

//   const myEventIds = myAttendances.map((a) => a.event_id);
//   const upcomingEvents = events.filter((e) => new Date(e.date) > new Date());
//   const myEvents = upcomingEvents.filter((e) => myEventIds.includes(e.id));

//   const displayedEvents = activeTab === "all" ? upcomingEvents : myEvents;

//   return (
//     <div className="min-h-screen bg-[var(--background)]">
//       <div className="max-w-7xl mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold mb-2">Eventos</h1>
//           <p className="opacity-60">
//             Descubra e participe de eventos incríveis
//           </p>
//         </div>

//         {/* Search */}
//         <Card className="p-4 mb-6 border border-[var(--border)] bg-[var(--card)]">
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 opacity-40" />
//             <Input
//               placeholder="Buscar eventos..."
//               className="pl-10 bg-[var(--secondary)] border-0"
//             />
//           </div>
//         </Card>

//         {/* Tabs */}
//         <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
//           <TabsList className="w-full md:w-auto">
//             <TabsTrigger value="all" className="flex-1 md:flex-none">
//               Todos os eventos
//             </TabsTrigger>
//             <TabsTrigger value="my" className="flex-1 md:flex-none">
//               Meus eventos ({myEvents.length})
//             </TabsTrigger>
//           </TabsList>
//         </Tabs>

//         {/* Events Grid */}
//         {displayedEvents.length === 0 ? (
//           <div className="text-center py-12">
//             <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
//               <Calendar className="w-8 h-8 text-white" />
//             </div>
//             <h3 className="text-xl font-bold mb-2">
//               {activeTab === "my"
//                 ? "Nenhum evento confirmado"
//                 : "Nenhum evento disponível"}
//             </h3>
//             <p className="opacity-60">
//               {activeTab === "my"
//                 ? "Participe de eventos para vê-los aqui"
//                 : "Os grupos ainda não criaram eventos"}
//             </p>
//           </div>
//         ) : (
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {displayedEvents.map((event) => {
//               const isAttending = myEventIds.includes(event.id);
//               const eventDate = new Date(event.date);
//               const isToday =
//                 format(eventDate, "yyyy-MM-dd") ===
//                 format(new Date(), "yyyy-MM-dd");

//               return (
//                 <Card
//                   key={event.id}
//                   className="overflow-hidden border border-[var(--border)] bg-[var(--card)] hover:shadow-lg transition-shadow"
//                 >
//                   {/* Event Image */}
//                   <div className="relative h-48 bg-gradient-to-br from-pink-500 to-rose-500">
//                     {event.coverImage ? (
//                       <img
//                         src={event.coverImage}
//                         alt={event.title}
//                         className="w-full h-full object-cover"
//                       />
//                     ) : (
//                       <div className="w-full h-full flex items-center justify-center">
//                         <Calendar className="w-16 h-16 text-white opacity-50" />
//                       </div>
//                     )}
//                     {isToday && (
//                       <Badge className="absolute top-3 right-3 bg-red-500 text-white">
//                         Hoje
//                       </Badge>
//                     )}
//                   </div>

//                   {/* Event Info */}
//                   <div className="p-6">
//                     {/* Date and Time */}
//                     <div className="flex items-center gap-2 text-sm opacity-60 mb-3">
//                       <Clock className="w-4 h-4" />
//                       <span>
//                         {format(eventDate, "d 'de' MMMM 'às' HH:mm", {
//                           locale: ptBR,
//                         })}
//                       </span>
//                     </div>

//                     {/* Title */}
//                     <h3 className="font-bold text-xl mb-2 line-clamp-2">
//                       {event.title}
//                     </h3>

//                     {/* Description */}
//                     {event.description && (
//                       <p className="text-sm opacity-60 mb-3 line-clamp-2">
//                         {event.description}
//                       </p>
//                     )}

//                     {/* Location */}
//                     {event.location && (
//                       <div className="flex items-center gap-2 text-sm mb-3">
//                         <MapPin className="w-4 h-4 opacity-40" />
//                         <span className="opacity-60">{event.location}</span>
//                       </div>
//                     )}

//                     {/* Category & Attendees */}
//                     <div className="flex items-center justify-between mb-4">
//                       <Badge className={categoryColors[event.category]}>
//                         {event.category}
//                       </Badge>
//                       <div className="flex items-center gap-1 text-sm opacity-60">
//                         <Users className="w-4 h-4" />
//                         {event.attendees_count}
//                       </div>
//                     </div>

//                     {/* Group Info */}
//                     <div className="flex items-center gap-2 mb-4 pt-4 border-t border-[var(--border)]">
//                       <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
//                         <Users className="w-4 h-4 text-white" />
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <p className="text-sm font-medium truncate">
//                           {event.group_name}
//                         </p>
//                         <p className="text-xs opacity-60">
//                           Organizado por {event.organizer_name}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Action Button */}
//                     {isAttending ? (
//                       <Button variant="outline" className="w-full" disabled>
//                         <Check className="w-4 h-4 mr-2" />
//                         Você confirmou presença
//                       </Button>
//                     ) : (
//                       <Button
//                         className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
//                         onClick={() => attendEventMutation.mutate(event.id)}
//                         disabled={attendEventMutation.isPending}
//                       >
//                         Confirmar presença
//                       </Button>
//                     )}
//                   </div>
//                 </Card>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Eventos;
