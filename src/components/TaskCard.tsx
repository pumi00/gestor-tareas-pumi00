interface Task {
    id: number;
    title: string;
    subjectName: string;
    description: string;
}

interface Props {
    task: Task;
    color: string;
    onDelete: (id: number) => void;
    onSelect: () => void;
}

export default function TaskCard({
    task,
    color,
    onDelete,
    onSelect,
}: Props) {
    return (
        <div
            className="task-card"
            style={{ backgroundColor: color }}
            onClick={(e) => {
                e.stopPropagation();
                onSelect();
            }}
        >
            <div className="task-content">
                {task.title && (
                    <strong className="task-title">{task.title}</strong>
                )}

                <span className="task-subject">{task.subjectName}</span>

                {task.description && (
                    <p className="task-description">{task.description}</p>
                )}
            </div>

            <button
                className="task-delete"
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete(task.id);
                }}
            >
                ✕
            </button>
        </div>
    );
}