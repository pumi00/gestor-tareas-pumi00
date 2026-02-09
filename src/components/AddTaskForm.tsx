import { useState } from "react";

interface Props {
    onAdd: (name: string, color: string) => void;
    onClose: () => void;
}

export default function AddSubjectForm({ onAdd, onClose }: Props) {
    const [name, setName] = useState("");
    const [color, setColor] = useState("#007bff");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        onAdd(name, color);
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h3>New task</h3>

                <div className="subject-form-row">
                    <input
                        type="text"
                        placeholder="Task name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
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