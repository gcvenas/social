import React from "react";
import { Avatar, AvatarFallBack, AvatarImage } from ".";
import { Plus } from "lucide-react";

const sampleStories = [
  {
    id: 1,
    name: "João Silva",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    name: "Maria Santos",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    name: "Pedro Costa",
    avatar:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop",
  },
  {
    id: 4,
    name: "Ana Lima",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
];

export default function Stories() {
  return (
    <div className="flex gap-4 overflow-x-auto scrollbar-hide mb-8 mt-6">
      {sampleStories.map((story) => (
        <div
          key={story.id}
          className="flex flex-col items-center gap-2 min-w-fit cursor-pointer"
        >
          <div className="relative flex items-center justify-center">
            <div className="relative w-[5.45rem] h-[5.45rem] flex items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500">
              <div className="w-[5rem] h-[5rem] rounded-full bg-white flex items-center justify-center">
                <Avatar className="w-[4.625rem] h-[4.625rem]">
                  <AvatarImage src={story.avatar} />
                  <AvatarFallBack className="bg-gradient-to-br from-pink-500 to-rose-500 text-white">
                    {story.name[0]}
                  </AvatarFallBack>
                </Avatar>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
