import { useState } from "react";
import api from "../services/api";

export default function LoginSimulator() {
    const [credentials, setCredentials] = useState({ username: "", password: "" });
    const [failedAttempts, setFailedAttempts] = useState(0);

    const [modal, setModal] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "success"
    });

    function handleChange(e) {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    }

    function handleLogin(e) {
        e.preventDefault();

        // Simulando que a senha correta seria "admin123"
        if (credentials.password === "admin123") {
            setModal({
                isOpen: true,
                title: "Sucesso!",
                message: "Login realizado com sucesso!",
                type: "success"
            });
            setFailedAttempts(0);
        } else {
            const newFails = failedAttempts + 1;
            setFailedAttempts(newFails);

            // RN01 e RN02: Geração automatizada de evento baseada em comportamento!
            if (newFails >= 3) {
                registrarEventoForcaBruta(credentials.username, newFails);
            } else {
                registrarEventoFalhaSimples(credentials.username);
                setModal({
                    isOpen: true,
                    title: "Acesso Negado",
                    message: "Senha incorreta! Tente novamente.",
                    type: "error"
                });
            }
        }
    }

    function registrarEventoFalhaSimples(user) {
        const evento = {
            source: "Tela de Login",
            eventType: "Login fail",
            description: `Usuário ${user} errou a senha.`
        };
        api.post("/events", evento).catch(err => console.error(err));
    }

    function registrarEventoForcaBruta(user, tentativas) {
        const evento = {
            source: "Tela de Login",
            eventType: "Login attack",
            description: `Possível ataque de brute force. Usuário ${user} errou a senha ${tentativas} vezes seguidas.`
        };
        api.post("/events", evento)
           .then(() => {
            setModal({
                    isOpen: true,
                    title: "Alerta de Segurança",
                    message: "O sistema detectou comportamento anômalo e bloqueou temporariamente novas tentativas.",
                    type: "error"
               });
           })
           .catch(err => console.error(err));
    }

    function closeModal() {
        setModal({ ...modal, isOpen: false });
    }

    const corDestaque = modal.type === "error" ? "#e74c3c" : "#27ae60";

    return (
        <div>
            <h1>Simulador de Acesso (Teste de Segurança)</h1>
            <p>Tente errar a senha algumas vezes para gerar eventos automáticos.</p>
            
            <form onSubmit={handleLogin} className="form-container" style={{ maxWidth: "400px", margin: "0 auto" }}>
                <input
                    name="username"
                    placeholder="Nome de Usuário"
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Senha"
                    onChange={handleChange}
                    required
                />
                <button type="submit" className="submit-button" style={{ backgroundColor: "#34495e" }}>
                    Entrar
                </button>
            </form>

            {failedAttempts > 0 && (
                <p style={{ textAlign: "center", color: "red", marginTop: "15px" }}>
                    Tentativas falhas: {failedAttempts}
                </p>
            )}

            {modal.isOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2 style={{ color: corDestaque, marginBottom: "15px" }}>
                            {modal.title}
                        </h2>
                        <p style={{ color: "#555", marginBottom: "25px" }}>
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