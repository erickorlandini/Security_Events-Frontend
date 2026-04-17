import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        api.get("/events")
           .then(res => setEvents(res.data))
           .catch(err => console.error(err));
    }, []);

    const totalEvents = events.length;
    
    const uniqueSources = new Set(events.map(ev => ev.source)).size;

    return (
        <div>
            <h1>Visão Geral do Sistema</h1>

            <div className="dashboard-cards">
                <div className="card">
                    <h3>Total de Eventos</h3>
                    <p className="card-number">{totalEvents}</p>
                </div>
                
                <div className="card card-warning">
                    <h3>Sistemas Monitorados</h3>
                    <p className="card-number">{uniqueSources}</p>
                </div>
            </div>

            <h2 style={{ marginTop: "40px", marginBottom: "15px", color: "#2c3e50" }}>
                Mensagem de Status
            </h2>
            <p>
                {totalEvents > 0 
                    ? "O monitoramento está ativo e registrando eventos corretamente." 
                    : "Nenhum evento registrado ainda. Vá em 'Registrar Evento' para testar."}
            </p>
        </div>
    );
}