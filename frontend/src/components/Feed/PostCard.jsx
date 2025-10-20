import React, { useState } from "react";
import { apiClient } from "../../../api/apiClient";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import {
  Avatar,
  AvatarFallBack,
  AvatarImage,
  Card,
  Button,
  Input,
} from "../ui";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Helper function to create page URLs. In a real app, this would use a router's API.
const createPageUrl = (pageName) => {
  switch (pageName) {
    case "Feed":
      return "/feed";
    case "Profile":
      return "/profile"; // Example, needs actual path
    default:
      return "/";
  }
};

export default function PostCard({ post, currentUser }) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [isLiked, setIsLiked] = useState(false);
  const queryClient = useQueryClient();

  const { data: comments = [] } = useQuery({
    queryKey: ["comments", post.id],
    queryFn: () =>
      apiClient.entities.Comment.filter({ post_id: post.id }, "-created_date"),
    enabled: showComments,
    initialData: [],
  });

  const { data: likes = [] } = useQuery({
    queryKey: ["likes", post.id],
    queryFn: () => apiClient.entities.Like.filter({ post_id: post.id }),
    initialData: [],
  });

  React.useEffect(() => {
    if (currentUser && likes.length > 0) {
      setIsLiked(likes.some((like) => like.user_email === currentUser.email));
    }
  }, [likes, currentUser]);

  const likeMutation = useMutation({
    mutationFn: async () => {
      if (isLiked) {
        const likeToDelete = likes.find(
          (like) => like.user_email === currentUser.email
        );
        if (likeToDelete) {
          await apiClient.entities.Like.delete(likeToDelete.id);
        }
      } else {
        await apiClient.entities.Like.create({
          post_id: post.id,
          user_email: currentUser.email,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["likes", post.id] });
      // The `setIsLiked` here is optimistic. The actual state will be set by the useEffect
      // after the query invalidation fetches new likes.
      // However, for immediate UI feedback, we can toggle it here and let useEffect correct it if needed.
      setIsLiked((prev) => !prev);

      // Create notification only if the action was a LIKE (i.e., it was NOT liked before)
      // and the current user is not the author of the post.
      if (!isLiked && currentUser.email !== post.created_by) {
        apiClient.entities.Notification.create({
          user_email: post.created_by,
          actor_name: currentUser.full_name,
          actor_avatar: currentUser.avatar,
          type: "like",
          content: "curtiu sua postagem.",
          link: createPageUrl("Feed"), // Or a specific post page if available
        });
      }
    },
  });

  const commentMutation = useMutation({
    mutationFn: (data) => apiClient.entities.Comment.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", post.id] });
      setCommentText("");

      // Create notification only if the current user is not the author of the post.
      if (currentUser.email !== post.created_by) {
        apiClient.entities.Notification.create({
          user_email: post.created_by,
          actor_name: currentUser.full_name,
          actor_avatar: currentUser.avatar,
          type: "comment",
          content: "comentou na sua postagem.",
          link: createPageUrl("Feed"),
        });
      }
    },
  });

  const handleComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    commentMutation.mutate({
      content: commentText,
      post_id: post.id,
      author_name: currentUser.full_name,
      author_avatar: currentUser.avatar,
    });
  };

  const deletePostMutation = useMutation({
    mutationFn: () => apiClient.entities.Post.delete(post.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const hasMedia = post.imageUrl || post.videoUrl;
  const isTextOnly = !hasMedia && post.caption;

  return (
    <Card className="mb-6 overflow-hidden border border-[var(--border)] bg-[var(--card)]">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={post.author_avatar} />
            <AvatarFallback className="bg-gradient-to-br from-pink-500 to-rose-500 text-white">
              {post.author_name?.[0] || "U"}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-sm">
              {post.author_name || "Usuário"}
            </p>
            <p className="text-xs opacity-60">
              {formatDistanceToNow(new Date(post.created_date), {
                addSuffix: true,
                locale: ptBR,
              })}
            </p>
          </div>
        </div>
        {currentUser?.email === post.created_by && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <MoreHorizontal className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => deletePostMutation.mutate()}
                className="text-red-600"
              >
                Excluir
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {/* Text-only post */}
      {isTextOnly && (
        <div className="px-4 pb-4">
          <p className="text-lg whitespace-pre-wrap">{post.caption}</p>
        </div>
      )}

      {/* Image or Video */}
      {hasMedia && (
        <>
          <div className="relative aspect-square bg-gray-100">
            {post.videoUrl ? (
              <video
                src={post.videoUrl}
                controls
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={post.imageUrl}
                alt={post.caption}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Caption for media posts */}
          {post.caption && (
            <div className="px-4 pt-4">
              <p className="text-sm">
                <span className="font-semibold mr-2">{post.author_name}</span>
                {post.caption}
              </p>
            </div>
          )}
        </>
      )}

      {/* Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-pink-50"
              onClick={() => likeMutation.mutate()}
            >
              <Heart
                className={`w-6 h-6 ${
                  isLiked ? "fill-pink-500 text-pink-500" : ""
                }`}
              />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => setShowComments(!showComments)}
            >
              <MessageCircle className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Share2 className="w-6 h-6" />
            </Button>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bookmark className="w-6 h-6" />
          </Button>
        </div>

        {/* Likes */}
        <p className="font-semibold text-sm mb-2">
          {likes.length} {likes.length === 1 ? "curtida" : "curtidas"}
        </p>

        {/* Comments */}
        {showComments && (
          <div className="mt-4 pt-4 border-t border-[var(--border)]">
            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={comment.author_avatar} />
                    <AvatarFallback className="bg-gray-200 text-xs">
                      {comment.author_name?.[0] || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold mr-2">
                        {comment.author_name}
                      </span>
                      {comment.content}
                    </p>
                    <p className="text-xs opacity-60 mt-1">
                      {formatDistanceToNow(new Date(comment.created_date), {
                        addSuffix: true,
                        locale: ptBR,
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Comment */}
            <form onSubmit={handleComment} className="flex gap-2">
              <Input
                placeholder="Adicione um comentário..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={!commentText.trim() || commentMutation.isPending}
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
              >
                Publicar
              </Button>
            </form>
          </div>
        )}
      </div>
    </Card>
  );
}
