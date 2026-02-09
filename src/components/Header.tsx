import React from "react";

export default function Header() {
return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
    <h1 className="text-2xl font-bold text-gray-800">Gestor de Asignaturas</h1>
    <nav>
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Añadir Asignatura
        </button>
    </nav>
    </header>
);
}
