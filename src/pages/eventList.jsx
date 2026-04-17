import { useEffect, useState } from "react";
import api from "../services/api";

export default function EventList() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        api.get("/events")
           .then(res => setEvents(res.data))
           .catch(err => console.error(err));
    }, []);

    const formatarData = (dataString) => {
        if (!dataString) return "Data indisponível";
        
        const data = new Date(dataString);

        return data.toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div>
            <h1>Eventos de Segurança (Análise IA)</h1>
            <table className="styled-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Origem</th>
                        <th>Risco</th>
                        <th>Data</th>
                        <th>Recomendação da IA</th>
                    </tr>
                </thead>
                <tbody>
                    {events.map(ev => (
                        <tr key={ev.id}>
                            <td>{ev.id}</td>
                            <td>{ev.source}</td>
                            <td style={{ fontWeight: "bold", color: ev.riskLevel === "alto" ? "red" : (ev.riskLevel === "medio" ? "orange" : "green") }}>
                                {ev.riskLevel.toUpperCase()}
                            </td>
                            <td>{formatarData(ev.timestamp)}</td>
                            <td style={{ fontStyle: "italic", color: "#34495e" }}>
                                {ev.aiRecommendation || "Sem análise disponível"}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}