import React from "react";
import '../Style/Header.css';

export default function Navbar() {
  return (
    <header className="w-full bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow-lg">
      <h1 className="text-2xl font-bold tracking-wide">Nebula nerd</h1>

      <nav className="flex gap-6 text-lg">
        <a href="#" className="hover:text-gray-300 transition-all">Home</a>
        <a href="#" className="hover:text-gray-300 transition-all">Sobre</a>
        <a href="#" className="hover:text-gray-300 transition-all">Cadastro</a>
      </nav>
    </header>
  );
}
