import { useState } from "react";

interface Slot {
    day: string;
    hour: number;
}

interface AddTaskModalProps {
    slot: Slot | null;
    subjects: {
        id: number;
        name: string;
    }[];
    onAdd: (task: {
        title: string;
        subjectId: number;
        day: string;
        hour: number;
    }) => void;
    onClose: () => void;
}

export default function AddTaskModal({
    slot,
    subjects,
    onAdd,
    onClose,
}: AddTaskModalProps) {
    /* --------- STATES --------- */
    const [title, setTitle] = useState("");
    const [subjectId, setSubjectId] = useState<number>(
        subjects[0]?.id ?? 0
    );

    const handleSubmit = () => {
        if (!subjectId) {
            alert("Please select a task");
            return;
        }
        onAdd({
            title,
            subjectId,
            day: slot.day,
            hour: slot.hour,
        });

        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h3>New task</h3>

                <p>
                    {slot.day} — {slot.hour}:00
                </p>

                <input
                    type="text"
                    placeholder="Title (optional)"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <select
                    value={subjectId}
                    onChange={(e) => setSubjectId(Number(e.target.value))}
                >
                    {subjects.map((s) => (
                        <option key={s.id} value={s.id}>
                            {s.name}
                        </option>
                    ))}
                </select>

                <button onClick={handleSubmit}>Save</button>
                <button onClick={onClose}>Cancel</button>
            </div>
        </div>
    );
}
