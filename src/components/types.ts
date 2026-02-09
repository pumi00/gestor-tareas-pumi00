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

export interface Task {
    id: number;
    title: string;
    subjectId: number;
    day: string;
    hour: number;
}
