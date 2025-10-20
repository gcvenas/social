import React, { useState, useEffect } from "react";
import { apiClient } from "../../api/apiClient";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Button,
  Input,
  Card,
  Avatar,
  AvatarFallBack,
  AvatarImage,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Label,
  TextArea,
} from "../components/ui";
import {
  Grid3x3,
  Bookmark,
  UserPlus,
  Settings,
  Link as LinkIcon,
} from "lucide-react";
const Skeleton = () => <div className="bg-gray-200 h-4 w-full rounded" />;

export default function Perfil() {
  const [currentUser, setCurrentUser] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editData, setEditData] = useState({});
  const queryClient = useQueryClient();

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const user = await apiClient.auth.me();
      setCurrentUser(user);
      setEditData({
        bio: user.bio || "",
        website: user.website || "",
        username: user.username || "",
      });
    } catch (error) {
      console.error("Error loading user:", error);
    }
  };

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["userPosts", currentUser?.email],
    queryFn: () =>
      apiClient.entities.Post.filter(
        { created_by: currentUser.email },
        "-created_date"
      ),
    enabled: !!currentUser,
    initialData: [],
  });

  const updateProfileMutation = useMutation({
    mutationFn: (data) => apiClient.auth.updateMe(data),
    onSuccess: () => {
      loadUser();
      setEditDialogOpen(false);
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
  });

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const { file_url } = await apiClient.integrations.Core.UploadFile({
        file,
      });
      await apiClient.auth.updateMe({ avatar: file_url });
      loadUser();
    } catch (error) {
      console.error("Error uploading avatar:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <Card className="p-8 mb-6 border border-[var(--border)] bg-[var(--card)]">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="relative group cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
                id="avatar-upload"
              />
              <label htmlFor="avatar-upload" className="cursor-pointer">
                <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
                  <AvatarImage src={currentUser?.avatar} />
                  <AvatarFallback className="bg-gradient-to-br from-pink-500 to-rose-500 text-white text-4xl">
                    {currentUser?.full_name?.[0] || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white text-xs font-medium">Alterar foto</p>
                </div>
              </label>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <h1 className="text-2xl font-bold">{currentUser?.full_name}</h1>
                <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="rounded-full">
                      <Settings className="w-4 h-4 mr-2" />
                      Editar perfil
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Editar Perfil</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Nome de usuário</Label>
                        <Input
                          value={editData.username}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              username: e.target.value,
                            })
                          }
                          placeholder="seu_usuario"
                        />
                      </div>
                      <div>
                        <Label>Bio</Label>
                        <TextArea
                          value={editData.bio}
                          onChange={(e) =>
                            setEditData({ ...editData, bio: e.target.value })
                          }
                          placeholder="Conte um pouco sobre você..."
                          className="h-24"
                        />
                      </div>
                      <div>
                        <Label>Website</Label>
                        <Input
                          value={editData.website}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              website: e.target.value,
                            })
                          }
                          placeholder="https://seu-site.com"
                        />
                      </div>
                      <Button
                        className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
                        onClick={() => updateProfileMutation.mutate(editData)}
                        disabled={updateProfileMutation.isPending}
                      >
                        Salvar alterações
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid grid-cols-3 gap-8 mb-4">
                <div className="text-center">
                  <p className="font-bold text-xl">{posts.length}</p>
                  <p className="text-sm opacity-60">publicações</p>
                </div>
                <div className="text-center">
                  <p className="font-bold text-xl">
                    {currentUser?.followers_count || 0}
                  </p>
                  <p className="text-sm opacity-60">seguidores</p>
                </div>
                <div className="text-center">
                  <p className="font-bold text-xl">
                    {currentUser?.following_count || 0}
                  </p>
                  <p className="text-sm opacity-60">seguindo</p>
                </div>
              </div>

              <div>
                <p className="font-medium mb-1">
                  @{currentUser?.username || "usuario"}
                </p>
                {currentUser?.bio && (
                  <p className="mb-2 opacity-80">{currentUser.bio}</p>
                )}
                {currentUser?.website && (
                  <a
                    href={currentUser.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 flex items-center gap-1 text-sm hover:underline"
                  >
                    <LinkIcon className="w-4 h-4" />
                    {currentUser.website}
                  </a>
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* Posts Grid */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full justify-center border-t border-[var(--border)] bg-transparent">
            <TabsTrigger value="posts" className="gap-2">
              <Grid3x3 className="w-4 h-4" />
              Publicações
            </TabsTrigger>
            <TabsTrigger value="saved" className="gap-2">
              <Bookmark className="w-4 h-4" />
              Salvos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-6">
            {isLoading ? (
              <div className="grid grid-cols-3 gap-1">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="aspect-square" />
                ))}
              </div>
            ) : posts.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                  <Grid3x3 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Nenhuma publicação ainda
                </h3>
                <p className="opacity-60">
                  Comece a compartilhar suas fotos e vídeos!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="aspect-square relative group cursor-pointer overflow-hidden"
                  >
                    <img
                      src={post.imageUrl || post.videoUrl}
                      alt={post.caption}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white">
                      <div className="flex items-center gap-2">
                        <UserPlus className="w-5 h-5" fill="white" />
                        <span className="font-semibold">
                          {post.likes_count || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="saved" className="mt-6">
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                <Bookmark className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Nenhum item salvo</h3>
              <p className="opacity-60">
                Salve publicações para vê-las mais tarde
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
