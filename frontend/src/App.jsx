import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  Feed,
  NovoPost,
  Signin,
  // Perfil,
  Mensagens,
  Notificacoes,
  Eventos,
  Explorar,
  // Grupo,
  Grupos,
} from "./pages";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Feed />} />
        <Route path="/novoPost" element={<NovoPost />} />
        <Route path="/mensagens" element={<Mensagens />} />
        <Route path="/grupos" element={<Grupos />} />
        <Route path="/explorar" element={<Explorar />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/notificacoes" element={<Notificacoes />}/>
        <Route path="/signin" element={<Signin />} />
        {/* <Route path="/perfil/:id" element={<Perfil />} />
        {/* <Route path="/perfil/:id" element={<Perfil />} />
        <Route path="/grupo/:id" element={<Grupo />} /> */}
      </Routes>
    </BrowserRouter>
  );
}
