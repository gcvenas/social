import React, { useState, useEffect, useRef } from "react";
import { apiClient } from "../../api/apiClient";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "../utils";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  TextArea,
  Avatar,
  AvatarFallBack,
  AvatarImage,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Progress,
} from "../components/ui";

import { Upload, X, Image as ImageIcon, Video, Type } from "lucide-react";

export default function NovoPost() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [fileType, setFileType] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [postType, setPostType] = useState("text"); // text, image, video
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const user = await apiClient.auth.me();
      setCurrentUser(user);
    } catch (error) {
      console.error("Error loading user:", error);
    }
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    const type = selectedFile.type.startsWith("video/") ? "video" : "image";
    setFileType(type);
    setPostType(type);

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(selectedFile);
  };

  const createPostMutation = useMutation({
    mutationFn: async () => {
      // Validar se há conteúdo
      if (!caption.trim() && !file) {
        throw new Error("Adicione texto ou mídia à postagem");
      }

      let fileUrl = null;
      if (file) {
        setUploadProgress(20);
        const { file_url } = await apiClient.integrations.CapiloadFile({
          file,
        });
        fileUrl = file_url;
        setUploadProgress(60);
      }

      const postData = {
        caption: caption.trim() || null,
        imageUrl: fileType === "image" && fileUrl ? fileUrl : null,
        videoUrl: fileType === "video" && fileUrl ? fileUrl : null,
        author_name: currentUser.full_name,
        author_avatar: currentUser.avatar,
        likes_count: 0,
        comments_count: 0,
      };

      setUploadProgress(80);
      await apiClient.entities.Post.api(postData);
      setUploadProgress(100);
    },
    onSuccess: () => {
      navigate(createPageUrl("Feed"));
    },
    onError: (error) => {
      console.error("Error creating post:", error);
      setUploadProgress(0);
    },
  });

  const clearMedia = () => {
    setFile(null);
    setPreview(null);
    setFileType(null);
    setPostType("text");
  };

  return (
    <div className="min-h-screen bg-[var(--background)] py-8">
      <div className="max-w-2xl mx-auto px-4">
        <Card className="border border-[var(--border)] bg-[var(--card)]">
          <CardHeader className="border-b border-[var(--border)]">
            <CardTitle className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={currentUser?.avatar} />
                <AvatarFallBack className="bg-gradient-to-br from-pink-500 to-rose-500 text-white">
                  {currentUser?.full_name?.[0] || "U"}
                </AvatarFallBack>
              </Avatar>
              <div>
                <p className="font-semibold">{currentUser?.full_name}</p>
                <p className="text-sm opacity-60">Criar nova postagem</p>
              </div>
            </CardTitle>
          </CardHeader>

          <CardContent className="p-6 space-y-6">
            <Tabs value={postType} onValueChange={setPostType}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="text" className="gap-2">
                  <Type className="w-4 h-4" />
                  Texto
                </TabsTrigger>
                <TabsTrigger value="image" className="gap-2">
                  <ImageIcon className="w-4 h-4" />
                  Imagem
                </TabsTrigger>
                <TabsTrigger value="video" className="gap-2">
                  <Video className="w-4 h-4" />
                  Vídeo
                </TabsTrigger>
              </TabsList>

              <TabsContent value="text" className="space-y-4 mt-6">
                <TextArea
                  placeholder="No que você está pensando?"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="min-h-48 text-lg resize-none"
                  autoFocus
                />
              </TabsContent>

              <TabsContent value="image" className="space-y-4 mt-6">
                {!preview ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-[var(--border)] rounded-2xl p-12 text-center cursor-pointer hover:border-pink-500 transition-all"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                      <ImageIcon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">
                      Escolha uma imagem
                    </h3>
                    <p className="opacity-60">
                      Arraste e solte ou clique para selecionar
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="relative rounded-2xl overflow-hidden bg-black">
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-full max-h-96 object-contain"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full"
                        onClick={clearMedia}
                      >
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                    <TextArea
                      placeholder="Escreva uma legenda... (opcional)"
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      className="min-h-24 resize-none"
                    />
                  </>
                )}
              </TabsContent>

              <TabsContent value="video" className="space-y-4 mt-6">
                {!preview ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-[var(--border)] rounded-2xl p-12 text-center cursor-pointer hover:border-pink-500 transition-all"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center">
                      <Video className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Escolha um vídeo</h3>
                    <p className="opacity-60">
                      Arraste e solte ou clique para selecionar
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="relative rounded-2xl overflow-hidden bg-black">
                      <video
                        src={preview}
                        controls
                        className="w-full max-h-96 object-contain"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full"
                        onClick={clearMedia}
                      >
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                    <TextArea
                      placeholder="Escreva uma legenda... (opcional)"
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      className="min-h-24 resize-none"
                    />
                  </>
                )}
              </TabsContent>
            </Tabs>

            {/* Upload Progress */}
            {uploadProgress > 0 && uploadProgress < 100 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Enviando...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} />
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => navigate(createPageUrl("Feed"))}
              >
                Cancelar
              </Button>
              <Button
                className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
                onClick={() => createPostMutation.mutate()}
                disabled={
                  createPostMutation.isPending || (!caption.trim() && !file)
                }
              >
                {createPostMutation.isPending
                  ? "Publicando..."
                  : "Compartilhar"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
