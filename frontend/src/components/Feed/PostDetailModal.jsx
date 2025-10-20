import React, { useState, useEffect } from "react";
import { apiClient } from "../../../api/apiClient";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  Avatar,
  AvatarFallBack,
  AvatarImage,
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

function PostDetailModal({ post, currentUser, isOpen, onClose }) {
  const [commentText, setCommentText] = useState("");
  const [isLiked, setIsLiked] = useState(false);
  const queryClient = useQueryClient();

  // Fetch comments for the current post
  const { data: comments = [] } = useQuery({
    queryKey: ["comments", post.id],
    queryFn: () =>
      apiClient.entities.Comment.filter({ post_id: post.id }, "-created_date"),
    enabled: isOpen,
    initialData: [],
  });

  // Fetch likes for the current post
  const { data: likes = [] } = useQuery({
    queryKey: ["likes", post.id],
    queryFn: () => apiClient.entities.Like.filter({ post_id: post.id }),
    enabled: isOpen,
    initialData: [],
  });

  // Check if the current user has liked the post
  useEffect(() => {
    if (currentUser && likes.length > 0) {
      setIsLiked(likes.some((like) => like.user_email === currentUser.email));
    }
  }, [likes, currentUser]);

  // Mutation for liking/unliking a post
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
      setIsLiked(!isLiked);
    },
  });

  // Mutation for adding a comment
  const commentMutation = useMutation({
    mutationFn: (data) => apiClient.entities.Comment.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", post.id] });
      setCommentText("");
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] p-0 gap-0 border-[var(--border)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
          {/* Left Side: Media */}
          <div className="flex items-center justify-center bg-black">
            {post.videoUrl ? (
              <video
                src={post.videoUrl}
                controls
                className="max-w-full max-h-full"
              />
            ) : (
              <img
                src={post.imageUrl}
                alt={post.caption}
                className="max-w-full max-h-full object-contain"
              />
            )}
          </div>

          {/* Right Side: Details and Comments */}
          <div className="flex flex-col bg-[var(--card)]">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={post.author_avatar} />
                  <AvatarFallback>{post.author_name?.[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm">{post.author_name}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full">
                <MoreHorizontal className="w-5 h-5" />
              </Button>
            </div>

            {/* Comments List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Post Caption */}
              {post.caption && (
                <div className="flex gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={post.author_avatar} />
                    <AvatarFallback>{post.author_name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold mr-2">
                        {post.author_name}
                      </span>
                      {post.caption}
                    </p>
                    <p className="text-xs opacity-60 mt-1">
                      {formatDistanceToNow(new Date(post.created_date), {
                        addSuffix: true,
                        locale: ptBR,
                      })}
                    </p>
                  </div>
                </div>
              )}

              {/* Existing Comments */}
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={comment.author_avatar} />
                    <AvatarFallback>{comment.author_name?.[0]}</AvatarFallback>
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

            {/* Actions & Comment Form */}
            <div className="p-4 border-t border-[var(--border)] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={() => likeMutation.mutate()}
                  >
                    <Heart
                      className={`w-6 h-6 ${
                        isLiked ? "fill-pink-500 text-pink-500" : ""
                      }`}
                    />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-full">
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
              <p className="font-semibold text-sm">
                {likes.length} {likes.length === 1 ? "curtida" : "curtidas"}
              </p>
              <form onSubmit={handleComment} className="flex gap-2">
                <Input
                  placeholder="Adicione um comentário..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="bg-[var(--secondary)]"
                />
                <Button
                  type="submit"
                  variant="ghost"
                  disabled={!commentText.trim() || commentMutation.isPending}
                >
                  Publicar
                </Button>
              </form>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default PostDetailModal;
