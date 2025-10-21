import React from "react";
import { Navigate, useNavigate } from "react-router-dom";


import {
  Home,
  Compass,
  Bell,
  MessageCircle,
  Users,
  Calendar,
  PlusCircle,
} from "lucide-react";



export default function Sidebar() {
  const navigate = useNavigate();
const redirect = (route = "") => {
  navigate(route)
}
  
const menuItems = [
  { name: "Página Inicial", icon: <Home size={24} />, route: "/"  },
  { name: "Explorar", icon: <Compass size={24} />, route: "/explorar"  },
  { name: "Notificações", icon: <Bell size={24} />, route: "/notificacoes"  },
  { name: "Mensagens", icon: <MessageCircle size={24} />, route: "/mensagens"  },
  { name: "Grupos", icon: <Users size={24} />, route: "/grupos"  },
  { name: "Eventos", icon: <Calendar size={24} />, route: "/eventos"  },
  { name: "Criar", icon: <PlusCircle size={24} />, route: "/novoPost"},
];


  return (
    <div className="w-60 border-r border-gray-300 bg-white h-screen sticky top-0 flex flex-col px-3 pt-2 pb-4 ">
      <div className="text-2xl font-bold text-pink-600 py-6 px-3">Social</div>
      <div className="h-full">
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => redirect(item.route)}
              className="flex items-center space-x-4 w-full py-3 px-3 my-1 rounded-lg hover:bg-gray-200 text-black transition-colors duration-300"
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </nav>
      </div>
      <div>
        <div className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-pink-500 text-white rounded-full flex items-center justify-center font-bold">
              G
            </div>
            <div>
              <p className="font-semibold">Gabriel Venas</p>
              <p className="text-sm text-gray-500">@usuario</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
