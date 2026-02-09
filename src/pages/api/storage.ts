/* ========= TYPES ========= */

export interface Subject {
    id: number;
    name: string;
    type: string;
    color: string;
    files: any[];
}

export interface Task {
    id: number;
    title: string;
    subjectId: number;
    day: string;
    hour: number;
    description: string;
}

/* ========= CONSTANTS ========= */

const SUBJECTS_KEY = "subjects";
const TASKS_KEY = "tasks";

/* ========= SUBJECTS ========= */

export const loadSubjects = (): Subject[] => {
    // evita error en SSR (Next.js)
    if (typeof window === "undefined") return [];

    const data = localStorage.getItem(SUBJECTS_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveSubjects = (subjects: Subject[]) => {
    if (typeof window === "undefined") return;

    localStorage.setItem(SUBJECTS_KEY, JSON.stringify(subjects));
};

/* ========= TASKS ========= */

export const loadTasks = (): Task[] => {
    if (typeof window === "undefined") return [];

    const data = localStorage.getItem(TASKS_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveTasks = (tasks: Task[]) => {
    if (typeof window === "undefined") return;

    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};