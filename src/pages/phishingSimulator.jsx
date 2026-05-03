import { useState } from "react";
import api from "../services/api";

export default function PhishingSimulator() {
    const [messageText, setMessageText] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    
    const [modal, setModal] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "success"
    });

    function handleSubmit(e) {
        e.preventDefault();

        if (messageText.trim() === "") {
            setModal({
                isOpen: true,
                title: "Atenção",
                message: "Por favor, cole o texto suspeito antes de analisar.",
                type: "error"
            });
            return;
        }

        setIsLoading(true);

        const eventoDTO = {
            source: "Detector de Phishing",
            eventType: "Social Engineering Attack",
            description: `Texto analisado:\n"${messageText}"`
        };

        api.post("/events", eventoDTO)
        .then(() => {
            setModal({
                isOpen: true,
                title: "Análise Concluída!",
                message: "A mensagem foi verificada pela Inteligência Artificial. Acesse o Dashboard para ler a recomendação completa e o nível de risco.",
                type: "success"
            });
            setMessageText(""); 
        })
        .catch(err => {
            console.error(err);
            setModal({
                isOpen: true,
                title: "Erro de Conexão",
                message: "Não foi possível conectar ao servidor de análise.",
                type: "error"
            });
        })
        .finally(() => {
            setIsLoading(false);
        });
    }

    function closeModal() {
        setModal({ ...modal, isOpen: false });
    }

    const corDestaque = modal.type === "error" ? "#e74c3c" : "#27ae60";

    return (
        <div>
            <h1>Detector de Phishing e Fraudes</h1>
            <p style={{ marginBottom: "20px" }}>
                Cole abaixo o conteúdo de um e-mail, SMS ou mensagem de chat suspeita. Nossa IA fará uma análise semântica para detectar tentativas de engenharia social.
            </p>
            
            <form onSubmit={handleSubmit} className="form-container" style={{ maxWidth: "600px", margin: "0 auto" }}>
                
                <textarea
                    placeholder="Ex: Prezado cliente, sua conta foi bloqueada. Clique no link http://banco-seguro-login.com para atualizar sua senha imediatamente..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    disabled={isLoading}
                    style={{ 
                        width: "100%", 
                        height: "200px", 
                        padding: "15px", 
                        borderRadius: "8px", 
                        border: "1px solid #ccc",
                        fontSize: "15px",
                        resize: "vertical"
                    }}
                />

                <button 
                    type="submit" 
                    className="submit-button" 
                    style={{ backgroundColor: "#34495e", opacity: (messageText && !isLoading) ? 1 : 0.6, marginTop: "15px" }}
                    disabled={!messageText || isLoading}
                >
                    {isLoading ? (
                        <>
                            <span className="spinner"></span> Processando Linguagem Natural...
                        </>
                    ) : (
                        "🔍 Analisar Mensagem"
                    )}
                </button>
            </form>

            {modal.isOpen && (
                <div className="modal-overlay">
                    <div className="modal-content" style={{ maxWidth: "400px" }}>
                        <h2 style={{ color: corDestaque, marginBottom: "15px" }}>
                            {modal.title}
                        </h2>
                        <p style={{ color: "#555", marginBottom: "25px", lineHeight: "1.5" }}>
                            {modal.message}
                        </p>
                        <button onClick={closeModal} className="submit-button" style={{ backgroundColor: corDestaque }}>
                            Fechar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}