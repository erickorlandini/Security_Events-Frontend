import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/">Dashboard</Link>
            <Link to="/events">Eventos</Link>
            <Link to="/create">Registrar Evento</Link>
            <Link to="/login-sim">Simulador de Login</Link>
            <Link to="/file-analysis">Análise de Arquivos</Link>
            <Link to="/phishing-sim">Detector de Phishing</Link>
        </nav>
    );
}