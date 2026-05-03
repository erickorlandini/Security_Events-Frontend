import { useState } from "react";
import api from "../services/api";

export default function FileAnalysis() {
    const [file, setFile] = useState(null);

    const [isLoading, setIsLoading] = useState(false);

    const [modal, setModal] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "success"
    });

    const allowedExtensions = ["txt", "xml", "xlsx"];

    function handleFileChange(e) {
        const selectedFile = e.target.files[0];

        if (selectedFile) {
            const fileExtension = selectedFile.name.split('.').pop().toLowerCase();

            if (!allowedExtensions.includes(fileExtension)) {
                setModal({
                    isOpen: true,
                    title: "Arquivo Bloqueado",
                    message: `Extensão não permitida. Você tentou enviar um arquivo .${fileExtension}. Apenas TXT, XML e XLSX são aceitos.`,
                    type: "error"
                });
                setFile(null);
                e.target.value = null;
            } else {
                setFile(selectedFile);
            }
        }
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!file) {
            setModal({
                isOpen: true,
                title: "Atenção",
                message: "Por favor, selecione um arquivo válido antes de enviar.",
                type: "error"
            });
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        setIsLoading(true);

        api.post("/events/upload", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })
            .then(() => {
                setModal({
                    isOpen: true,
                    title: "Arquivo Analisado!",
                    message: `O arquivo ${file.name} foi analisado pela IA e o evento foi registrado com sucesso. Vá até o Dashboard para ver o resultado!`,
                    type: "success"
                });
                setFile(null);
                document.getElementById("fileInput").value = null;
            })
            .catch(err => {
                console.error(err);
                setModal({
                    isOpen: true,
                    title: "Erro",
                    message: "Ocorreu um erro ao enviar o arquivo para o servidor.",
                    type: "error"
                });
            }).finally(() => {
            setIsLoading(false);
        });
    }

    function closeModal() {
        setModal({ ...modal, isOpen: false });
    }

    const corDestaque = modal.type === "error" ? "#e74c3c" : "#27ae60";

    return (
        <div>
            <h1>Análise de Arquivos Suspeitos</h1>
            <p style={{ marginBottom: "20px" }}>
                Faça o upload de logs ou planilhas para que nossa IA verifique possíveis injeções de código ou padrões maliciosos.
            </p>

            <form onSubmit={handleSubmit} className="form-container" style={{ maxWidth: "500px", margin: "0 auto" }}>
                <label htmlFor="fileInput" className={`file-drop-area ${file ? 'has-file' : ''}`}>
                    <input
                        id="fileInput"
                        type="file"
                        onChange={handleFileChange}
                        accept=".txt, text/plain, .xml, application/xml, text/xml, .xlsx"
                        style={{ display: "none" }}
                    />
                    {file ? (
                        <>
                            <span style={{ fontSize: "40px" }}>📄</span>
                            <p style={{ fontWeight: "bold", color: "#2c3e50", marginTop: "10px" }}>
                                {file.name}
                            </p>
                            <p style={{ fontSize: "13px", color: "#7f8c8d", marginTop: "5px" }}>
                                Clique para trocar o arquivo
                            </p>
                        </>
                    ) : (
                        <>
                            <span style={{ fontSize: "40px" }}>📤</span>
                            <p style={{ fontWeight: "bold", color: "#3498db", marginTop: "10px" }}>
                                Clique aqui para selecionar um arquivo
                            </p>
                            <p style={{ fontSize: "13px", color: "#7f8c8d", marginTop: "5px" }}>
                                Formatos suportados: .txt, .xml, .xlsx
                            </p>
                        </>
                    )}
                </label>

                <button 
                    type="submit" 
                    className="submit-button" 
                    style={{ backgroundColor: "#34495e", opacity: (file && !isLoading) ? 1 : 0.6, marginTop: "15px" }}
                    disabled={!file || isLoading}
                >
                   {isLoading ? (
                        <>
                            <span className="spinner"></span> Analisando com a IA...
                        </>
                    ) : (
                        "Enviar para Análise"
                    )}
                </button>
            </form>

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