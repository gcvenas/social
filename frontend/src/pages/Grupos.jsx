// import React, { useState, useEffect } from "react";
// import { apiClient } from "@/api/apiClient";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { Users, Plus, Search, Lock, Globe } from "lucide-react";
// import { Link } from "react-router-dom";
// import { createPageUrl } from "@/utils";
// import { Avatar, AvatarFallBack, AvatarImage, Badge, Button, Card, Input, TextArea } from "../components/ui"

// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// const categoryColors = {
//   tecnologia: "bg-blue-100 text-blue-800",
//   esportes: "bg-green-100 text-green-800",
//   música: "bg-purple-100 text-purple-800",
//   arte: "bg-pink-100 text-pink-800",
//   negócios: "bg-orange-100 text-orange-800",
//   educação: "bg-cyan-100 text-cyan-800",
//   jogos: "bg-indigo-100 text-indigo-800",
//   outro: "bg-gray-100 text-gray-800",
// };

// export default function Grupos() {
//   const [currentUser, setCurrentUser] = useState(null);
//   const [createDialogOpen, setCreateDialogOpen] = useState(false);
//   const [newGroup, setNewGroup] = useState({
//     name: "",
//     description: "",
//     category: "outro",
//     privacy: "publico",
//   });
//   const queryClient = useQueryClient();

//   useEffect(() => {
//     loadUser();
//   }, []);

//   const loadUser = async () => {
//     try {
//       const user = await apiClient.auth.me();
// apiCurrentUser(user);
//     } catch (error) {
//       console.error("Error loading user:", error);
//     }
//   };

//   const { data: groups = [], isLoading } = useQuery({
//     queryKey: ["groups"],
//     queryFn: () => { apiClient.entities.Groupapi"-created_date"() },
//     initialData: [],
//   });

//   const { data: myMemberships = [] } = useQuery({
//     queryKey: ["myMemberships", currentUser?.email],
//     queryFn: () =>
//       apiClient.entities.Groupapi.filter({ user_email: currentUser.email }),
//     enabled: !!currentUser,
//     initialData: [],
//   });

//   const createGroupMutation = useMutation({
//     mutationFn: async (groupData) => {
//       const group = await apiClient.entities.Groupapie(groupData);
//       await apiClient.entities.Groupapi.create({
//         group_id: group.id,
//         user_email: currentUser.email,
//         user_name: currentUser.full_name,
//         role: "admin",
//       });
//       return group;
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["groups"] });
//       queryClient.invalidateQueries({ queryKey: ["myMemberships"] });
//       setCreateDialogOpen(false);
//       setNewGroup({
//         name: "",
//         description: "",
//         category: "outro",
//         privacy: "publico",
//       });
//     },
//   });

//   const joinGroupMutation = useMutation({
//     mutationFn: (groupId) =>
//       apiClient.entities.Groupapi.create({
//         group_id: groupId,
//         user_email: currentUser.email,
//         user_name: currentUser.full_name,
//         role: "membro",
//       }),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["myMemberships"] });
//     },
//   });

//   const myGroupIds = myMemberships.map((m) => m.group_id);

//   return (
//     <div className="min-h-screen bg-[var(--background)]">
//       <div className="max-w-7xl mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//           <div>
//             <h1 className="text-3xl font-bold mb-2">Grupos</h1>
//             <p className="opacity-60">
//               Conecte-se com pessoas de interesses similares
//             </p>
//           </div>
//           <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
//             <DialogTrigger asChild>
//               <Button className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600">
//                 <Plus className="w-5 h-5 mr-2" />
//                 Criar Grupo
//               </Button>
//             </DialogTrigger>
//             <DialogContent className="bg-[var(--card)] text-[var(--foreground)] border-[var(--border)]">
//               <DialogHeader>
//                 <DialogTitle>Criar Novo Grupo</DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4">
//                 <div>
//                   <Label htmlFor="group-name">Nome do grupo</Label>
//                   <Input
//                     id="group-name"
//                     value={newGroup.name}
//                     onChange={(e) =>
//                       setNewGroup({ ...newGroup, name: e.target.value })
//                     }
//                     placeholder="Ex: Fotógrafos profissionais"
//                     className="bg-[var(--input)] border-[var(--border)]"
//                   />
//                 </div>
//                 <div>
//                   <Label htmlFor="group-desc">Descrição</Label>
//                   <TextArea
//                     id="group-desc"
//                     value={newGroup.description}
//                     onChange={(e) =>
//                       setNewGroup({ ...newGroup, description: e.target.value })
//                     }
//                     placeholder="Sobre o que é este grupo..."
//                     className="h-24 bg-[var(--input)] border-[var(--border)]"
//                   />
//                 </div>
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <Label htmlFor="group-cat">Categoria</Label>
//                     <Select
//                       value={newGroup.category}
//                       onValueChange={(value) =>
//                         setNewGroup({ ...newGroup, category: value })
//                       }
//                     >
//                       <SelectTrigger
//                         id="group-cat"
//                         className="bg-[var(--input)] border-[var(--border)]"
//                       >
//                         <SelectValue />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="tecnologia">Tecnologia</SelectItem>
//                         <SelectItem value="esportes">Esportes</SelectItem>
//                         <SelectItem value="música">Música</SelectItem>
//                         <SelectItem value="arte">Arte</SelectItem>
//                         <SelectItem value="negócios">Negócios</SelectItem>
//                         <SelectItem value="educação">Educação</SelectItem>
//                         <SelectItem value="jogos">Jogos</SelectItem>
//                         <SelectItem value="outro">Outro</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <div>
//                     <Label htmlFor="group-privacy">Privacidade</Label>
//                     <Select
//                       value={newGroup.privacy}
//                       onValueChange={(value) =>
//                         setNewGroup({ ...newGroup, privacy: value })
//                       }
//                     >
//                       <SelectTrigger
//                         id="group-privacy"
//                         className="bg-[var(--input)] border-[var(--border)]"
//                       >
//                         <SelectValue />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="publico">Público</SelectItem>
//                         <SelectItem value="privado">Privado</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                 </div>
//                 <Button
//                   className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
//                   onClick={() => createGroupMutation.mutate(newGroup)}
//                   disabled={!newGroup.name || createGroupMutation.isPending}
//                 >
//                   {createGroupMutation.isPending ? "Criando..." : "Criar Grupo"}
//                 </Button>
//               </div>
//             </DialogContent>
//           </Dialog>
//         </div>

//         {/* Search */}
//         <Card className="p-4 mb-8 border border-[var(--border)] bg-[var(--card)]">
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 opacity-40" />
//             <Input
//               placeholder="Pesquisar grupos..."
//               className="pl-10 bg-[var(--secondary)] border-0"
//             />
//           </div>
//         </Card>

//         {/* My Groups */}
//         {myMemberships.length > 0 && (
//           <div className="mb-8">
//             <h2 className="text-xl font-bold mb-4">Meus Grupos</h2>
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {groups
//                 .filter((group) => myGroupIds.includes(group.id))
//                 .map((group) => (
//                   <Link
//                     key={group.id}
//                     to={createPageUrl(`Grupo?id=${group.id}`)}
//                   >
//                     <Card className="p-6 border border-[var(--border)] bg-[var(--card)] hover:shadow-lg transition-shadow cursor-pointer">
//                       <div className="flex items-start justify-between mb-4">
//                         <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center">
//                           <Users className="w-7 h-7 text-white" />
//                         </div>
//                         {group.privacy === "privado" ? (
//                           <Lock className="w-4 h-4 opacity-40" />
//                         ) : (
//                           <Globe className="w-4 h-4 opacity-40" />
//                         )}
//                       </div>
//                       <h3 className="font-bold text-lg mb-2">{group.name}</h3>
//                       <p className="text-sm opacity-60 mb-3 line-clamp-2">
//                         {group.description}
//                       </p>
//                       <div className="flex items-center justify-between">
//                         <Badge className={categoryColors[group.category]}>
//                           {group.category}
//                         </Badge>
//                         <p className="text-sm opacity-60">
//                           {group.members_count} membros
//                         </p>
//                       </div>
//                     </Card>
//                   </Link>
//                 ))}
//             </div>
//           </div>
//         )}

//         {/* Discover Groups */}
//         <div>
//           <h2 className="text-xl font-bold mb-4">Descobrir Grupos</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {groups
//               .filter((group) => !myGroupIds.includes(group.id))
//               .map((group) => (
//                 <Card
//                   key={group.id}
//                   className="p-6 border border-[var(--border)] bg-[var(--card)] hover:shadow-lg transition-shadow"
//                 >
//                   <div className="flex items-start justify-between mb-4">
//                     <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
//                       <Users className="w-7 h-7 text-white" />
//                     </div>
//                     {group.privacy === "privado" ? (
//                       <Lock className="w-4 h-4 opacity-40" />
//                     ) : (
//                       <Globe className="w-4 h-4 opacity-40" />
//                     )}
//                   </div>
//                   <h3 className="font-bold text-lg mb-2">{group.name}</h3>
//                   <p className="text-sm opacity-60 mb-3 line-clamp-2">
//                     {group.description}
//                   </p>
//                   <div className="flex items-center justify-between mb-4">
//                     <Badge className={categoryColors[group.category]}>
//                       {group.category}
//                     </Badge>
//                     <p className="text-sm opacity-60">
//                       {group.members_count} membros
//                     </p>
//                   </div>
//                   <Button
//                     className="w-full"
//                     variant="outline"
//                     onClick={() => joinGroupMutation.mutate(group.id)}
//                     disabled={joinGroupMutation.isPending}
//                   >
//                     <Plus className="w-4 h-4 mr-2" />
//                     Participar
//                   </Button>
//                 </Card>
//               ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
