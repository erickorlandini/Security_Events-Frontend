import { useEffect, useState } from "react";
import api from "../services/api";

export default function EventList() {
    const [events, setEvents] = useState([]);

    const [modalInfo, setModalInfo] = useState({
        isOpen: false,
        text: ""
    });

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

    function openModal(recomendacao) {
        setModalInfo({ isOpen: true, text: recomendacao });
    }

    function closeModal() {
        setModalInfo({ isOpen: false, text: "" });
    }

    return (
        <div>
            <h1>Eventos de Segurança (Análise IA)</h1>
            <table className="styled-table">
                <thead>
                    <tr>
                        <th style={{ width: "15%" }}>Evento</th>
                        <th style={{ width: "40%" }}>Descrição</th>
                        <th style={{ width: "10%" }}>Risco</th>
                        <th style={{ width: "15%" }}>Classificação</th>
                        <th style={{ width: "20%", textAlign: "center" }}>Recomendação da IA</th>
                    </tr>
                </thead>
                <tbody>
                    {events.map(ev => (
                        <tr key={ev.id}>
                            <td>{ev.source}</td>
                            <td>{ev.description}</td>
                            <td style={{ fontWeight: "bold", color: ev.riskLevel === "alto" ? "red" : (ev.riskLevel === "medio" ? "orange" : "green") }}>
                                {ev.riskLevel.toUpperCase()}
                            </td>
                            <td style={{ fontWeight: "bold"}}>
                                {ev.eventType.toUpperCase()}
                            </td>
                            
                            <td style={{ textAlign: "center" }}>
                                {ev.aiRecommendation ? (
                                    <button 
                                        onClick={() => openModal(ev.aiRecommendation)}
                                        className="submit-button"
                                        style={{ backgroundColor: "#3498db", padding: "8px 12px", fontSize: "14px" }}
                                    >
                                        💡 Ver Análise
                                    </button>
                                ) : (
                                    <span style={{ fontStyle: "italic", color: "#95a5a6" }}>Sem análise</span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {modalInfo.isOpen && (
                <div className="modal-overlay">
                    <div className="modal-content" style={{ maxWidth: "600px", textAlign: "left" }}>
                        <h2 style={{ color: "#2c3e50", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
                            💡 Análise do Especialista (IA)
                        </h2>
                        
                        <p style={{ marginTop: "20px", marginBottom: "30px", lineHeight: "1.6", fontSize: "16px" }}>
                            {modalInfo.text}
                        </p>
                        
                        <div style={{ textAlign: "center" }}>
                            <button onClick={closeModal} className="submit-button" style={{ backgroundColor: "#34495e" }}>
                                Fechar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}