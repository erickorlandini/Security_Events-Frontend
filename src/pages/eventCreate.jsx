import { useState } from "react";
import api from "../services/api";

export default function EventCreate() {

    const [form, setForm] = useState({
        source: "",
        eventType: "",
        description: ""
    });

    const [showModal, setShowModal] = useState(false);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        api.post("/events", form)
           .then(() => {
               setShowModal(true);
               setForm({ source: "", eventType: "", description: "" });
           })
           .catch(err => console.error(err));
    }

    function closeModal() {
        setShowModal(false);
    }

    return (
        <div>
            <h1>Registrar Evento de Segurança</h1>
            <form onSubmit={handleSubmit} className="form-container">
                <input
                    name="source"
                    placeholder="Origem"
                    onChange={handleChange}
                />
                <input
                    name="eventType"
                    placeholder="Tipo de Evento"
                    onChange={handleChange}
                />
                <textarea
                    name="description"
                    placeholder="Descrição"
                    onChange={handleChange}
                />
                <button type="submit" className="submit-button">Enviar</button>
            </form>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Sucesso!</h2>
                        <p>O evento de segurança foi registrado no sistema.</p>
                        <button onClick={closeModal} className="submit-button">
                            Fechar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}