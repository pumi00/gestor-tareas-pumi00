import { useEffect, useState } from "react";
import TaskCard from "./TaskCard";
import SubjectCard from "./SubjectCard";
import AddSubjectForm from "./AddTaskForm";
import AddTaskModal from "./AddTaskModal";
import { SubjectFile } from "./types";

import { loadSubjects, loadTasks } from "../pages/api/storage";

/* ----------------==== TIPOS ----------------==== */

export interface Task {
  id: number;
  title: string;
  subjectId: number;
  day: string;
  hour: number;
  description: string;
}

export interface Subject {
  id: number;
  name: string;
  type: string;
  color: string;
  files: SubjectFile[];
}

/* ----------------==== CONSTANTES ----------------==== */

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const todayIndex = new Date().getDay();

const todayName =
  todayIndex === 0
    ? "Sunday"
    : days[todayIndex - 1];

// Empieza a las 5:00
const hours = Array.from({ length: 19 }, (_, i) => i + 5);

export default function Dashboard() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  const [selectedSlot, setSelectedSlot] = useState<{
    day: string;
    hour: number;
  } | null>(null);

  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const [showSubjects, setShowSubjects] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    setSubjects(loadSubjects() || []);
    setTasks(loadTasks() || []);

    setSelectedDay(todayName);
  }, []);

  /* ---------------- SUBJECTS ---------------- */

  const addSubject = (name: string, color: string) => {
    setSubjects((prev) => [
      ...prev,
      {
        id: Date.now(),
        name,
        type: '',
        color,
        files: [],
      },
    ]);

    setShowAddForm(false);
  };

  const removeSubject = (id: number) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  };

  const addFile = (subjectId: number, file: SubjectFile) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId ? { ...s, files: [...s.files, file] } : s
      )
    );
  };

  const removeFile = (subjectId: number, fileId: number) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? { ...s, files: s.files.filter((f) => f.id !== fileId) }
          : s
      )
    );
  };

  /* ---------------- TASKS ---------------- */

  const addTask = (data: Omit<Task, "id">) => {
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...data,
        title: data.title || "",
      },
    ]);
  };

  const removeTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  /* ---------------- FILTRAR POR DÍA ---------------- */

  const tasksOfDay = selectedDay
    ? tasks.filter((t) => t.day === selectedDay).sort((a, b) => a.hour - b.hour)
    : tasks;

  const groupedBySubject = tasksOfDay.reduce<Record<number, Task[]>>(
    (acc, task) => {
      if (!acc[task.subjectId]) acc[task.subjectId] = [];
      acc[task.subjectId].push(task);
      return acc;
    },
    {}
  );

  return (
    <div className={`dashboard ${!showSubjects ? "full-calendar" : ""}`}>
      {/* --------------- CALENDAR --------------- */}
      <div className="calendar">
        <div className="calendar-title">
          <button
            className="hamburger"
            onClick={() => setShowSubjects((prev) => !prev)}
          >
            ☰
          </button>
          Weekly Planner
        </div>

        <div className="calendar-header">
          <div></div>
          {days.map((day) => (
            <div
              key={day}
              className={`calendar-day-header ${selectedDay === day ? "active-day" : ""
                }`}
              onClick={() => setSelectedDay(day)}
            >
              {day}
            </div>
          ))}
        </div>

        {hours.map((hour) => (
          <div key={hour} className="calendar-row">
            <div className="hour-cell">{hour}:00</div>

            {days.map((day) => (
              <div
                key={day}
                className={`day-cell ${day === todayName ? "today-column" : ""}`}
                onClick={() => {
                  setSelectedSlot({ day, hour });
                  setSelectedDay(day);
                }}
              >
                {tasks
                  .filter((task) => task.day === day && task.hour === hour)
                  .map((task) => {
                    const subject = subjects.find(
                      (s) => s.id === task.subjectId
                    );

                    {/* ------------------ TASK CARD IN CALENDAR ------------ */ }
                    return (
                      <TaskCard
                        key={task.id}
                        task={{
                          id: task.id,
                          title: task.title || "",
                          subjectName: subject?.name || "Nothing task",
                          description: task.description || "",
                        }}
                        color={subject?.color || "#3b82f6"}
                        onDelete={removeTask}
                        onSelect={() => setSelectedDay(task.day)}
                      />
                    );
                  })}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* --------------- SUBJECTS --------------- */}
      {showSubjects && (
        <div className="subjects">
          <div className="subjects-header">
            <div className="subject-title">
              {selectedDay ? (
                <>
                  <span>{selectedDay}'s tasks</span>

                  <button
                    className="clear-day-btn"
                    onClick={() => setSelectedDay(null)}
                  >
                    Show all tasks
                  </button>
                </>
              ) : (
                "My Tasks"
              )}
            </div>

            <button
              className="add-subject-btn"
              onClick={() => setShowAddForm(true)}
            >
              ➕ Add task
            </button>
          </div>

          {showAddForm && (
            <AddSubjectForm
              onAdd={addSubject}
              onClose={() => setShowAddForm(false)}
            />
          )}

          {(selectedDay ? Object.keys(groupedBySubject).length === 0 : subjects.length === 0) && (
            <p style={{ fontSize: "14px", color: "#666" }}>
              Nothing
            </p>
          )}

          {(selectedDay
            ? subjects.filter((s) => groupedBySubject[s.id])
            : subjects
          ).map((subject) => (
            <div key={subject.id}>
              <SubjectCard
                subject={subject}
                onDelete={removeSubject}
                onAddFile={addFile}
                onRemoveFile={removeFile}
              />

              {selectedDay && (
                <div className="day-task-list">
                  {groupedBySubject[subject.id].map((task) => (
                    <div key={task.id} className="day-task-row">
                      <span>{task.hour}:00</span>
                      <strong>{task.title}</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* --------------- MODAL --------------- */}
      {selectedSlot && (
        <AddTaskModal
          slot={selectedSlot}
          subjects={subjects}
          onAdd={addTask}
          onClose={() => setSelectedSlot(null)}
        />
      )}
    </div>
  );
}