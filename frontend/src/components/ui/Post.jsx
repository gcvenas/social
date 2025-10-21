import React from "react";
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";

export default function Post({ post }) {
  return (
    <div className="bg-white px-15">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-pink-500 text-white rounded-full flex items-center justify-center font-bold">
            {post.user[0]}
          </div>
          <div>
            <p className="font-semibold">{post.user}</p>
            <p className="text-sm text-gray-500">{post.time}</p>
          </div>
        </div>
        <button className="text-gray-900 text-22 font-bold tracking-wider">
          ...
        </button>
      </div>

      {/* Texto */}
      {post.text && <p className="mt-4">{post.text}</p>}

      {/* Imagem com proporção exata 4:5 (0.8) */}
      {post.image && (
        <div className="relative mt-3 overflow-hidden">
          <div className="aspect-[4/5] max-w-[468px] bg-gray-100 w-full">
            <img
              src={post.image}
              alt=""
              className="w-full h-full object-cover"
              draggable="false"
            />
          </div>
        </div>
      )}

      {/* Footer (ações) */}
      <div className="flex justify-between items-center mt-4 text-gray-600 border-b border-gray-300 pb-6">
        <div className="flex space-x-6">
          <button className="flex items-center space-x-1 hover:text-pink-600">
            <Heart size={22} /> <span>0</span>
          </button>
          <button className="flex items-center space-x-1 hover:text-pink-600">
            <MessageCircle size={22} />
          </button>
          <button className="hover:text-pink-600">
            <Share2 size={22} />
          </button>
        </div>
        <button className="hover:text-pink-600">
          <Bookmark size={22} />
        </button>
      </div>
    </div>
  );
}
