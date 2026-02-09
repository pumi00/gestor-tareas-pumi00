export interface SubjectFile {
    id: number;
    name: string;
    url: string;
}

export interface Subject {
    id: number;
    name: string;
    type: string;
    color: string;
    files: SubjectFile[];
}

interface Props {
    subject: Subject;
    onDelete: (id: number) => void;
    onAddFile: (subjectId: number, file: SubjectFile) => void;
    onRemoveFile: (subjectId: number, fileId: number) => void;
}

export default function SubjectCard({
    subject,
    onDelete,
    onAddFile,
    onRemoveFile,
}: Props) {
    return (
        <div
            className="subject-card"
            style={{
                borderLeft: `6px solid ${subject.color}`,
                backgroundColor: `${subject.color}20`,
                padding: "10px",
                marginBottom: "10px",
            }}
        >
            <h3>{subject.name}</h3>
            <div className="subject-type">{subject.type}</div>

            <label className="upload-file-btn">
                Añadir archivo
                <input
                    type="file"
                    hidden
                    onChange={(e) => {
                        if (e.target.files?.[0]) {
                            const nativeFile = e.target.files[0];

                            const customFile: SubjectFile = {
                                id: Date.now(),
                                name: nativeFile.name,
                                url: URL.createObjectURL(nativeFile),
                            };

                            onAddFile(subject.id, customFile);
                        }
                    }}
                />
            </label>

            <div className="files-list">
                {subject.files.map((file) => (
                    <div key={file.id} className="file-row">
                        <a
                            href={file.url}
                            target="_blank"
                            className="file-card"
                        >
                            {file.name}
                        </a>

                        <button
                            className="delete-file-btn"
                            onClick={() =>
                                onRemoveFile(subject.id, file.id)
                            }
                        >
                            
                        </button>
                    </div>
                ))}
            </div>

            <button onClick={() => onDelete(subject.id)}>
                Eliminar
            </button>
        </div>
    );
}