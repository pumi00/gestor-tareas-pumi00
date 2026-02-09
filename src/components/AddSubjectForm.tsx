import { useState } from "react";

interface Props {
    onAdd: (name: string, color: string) => void;
    onClose: () => void;
}

export default function AddSubjectForm({ onAdd, onClose }: Props) {
    const [nombre, setNombre] = useState("");
    const [color, setColor] = useState("#007bff");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!nombre.trim()) return;

        onAdd(nombre, color);
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h3>New task</h3>

                <div className="subject-form-row">
                    <input
                        type="text"
                        placeholder="Name task"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        className="subject-name-input"
                    />

                    <input
                        type="color"
                        className="color-picker"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                    />
                </div>

                <button type="button" onClick={handleSubmit}>
                    Add
                </button>

                <button type="button" onClick={onClose}>
                    Cancel
                </button>
            </div>
        </div>
    );
}