import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { taskRepository } from "../repository/taskRepository";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useTaskContext } from "../hooks/useTaskContext";
import type { ITask } from "../types/ITask";

const categoryLabels = {
  Study: "Навчання",
  Home: "Дім",
  Work: "Робота",
  Misc: "Інше",
} as const;

const priorityLabels = {
  low: "Низький",
  medium: "Середній",
  high: "Високий",
} as const;

type LocalTaskDetails = Pick<ITask, "description" | "priority" | "category">;

export const TaskDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setEditingTask } = useTaskContext();
  const [localTaskDetails] = useLocalStorage<Record<string, LocalTaskDetails>>(
    "task_details",
    {},
  );
  const [task, setTask] = useState<ITask | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadedTaskId, setLoadedTaskId] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const abortController = new AbortController();
    taskRepository
      .getById(id, abortController.signal)
      .then((loadedTask) => {
        setTask({
          ...loadedTask,
          ...localTaskDetails[String(loadedTask.id)],
        });
        setError(null);
        setLoadedTaskId(id);
      })
      .catch((requestError: unknown) => {
        if (abortController.signal.aborted) return;
        setError(
          requestError instanceof Error && requestError.message
            ? requestError.message
            : "Не вдалося завантажити завдання.",
        );
        setLoadedTaskId(id);
      });

    return () => abortController.abort();
  }, [id, localTaskDetails]);

  if (!id) {
    return (
      <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
        Завдання не знайдено.
      </p>
    );
  }

  if (loadedTaskId !== id) {
    return (
      <p aria-live="polite" className="py-8 text-center text-slate-600">
        Завантаження завдання…
      </p>
    );
  }

  if (error || !task) {
    return (
      <section className="rounded-2xl border border-red-200 bg-white p-6">
        <p className="text-sm text-red-700">
          {error ?? "Завдання не знайдено."}
        </p>
        <Link
          className="mt-4 inline-flex rounded-lg px-3 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
          to="/"
        >
          Повернутися до завдань
        </Link>
      </section>
    );
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="text-xl font-bold text-slate-900">{task.title}</h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          {task.completed ? "Виконано" : "До виконання"}
        </span>
      </div>
      <dl className="mt-5 space-y-4 text-sm">
        <div>
          <dt className="font-semibold text-slate-500">Опис</dt>
          <dd className="mt-1 whitespace-pre-wrap text-slate-800">
            {task.description || "Опис відсутній"}
          </dd>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-slate-500">Категорія</dt>
            <dd className="mt-1 text-slate-800">
              {categoryLabels[task.category]}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-500">Пріоритет</dt>
            <dd className="mt-1 text-slate-800">
              {priorityLabels[task.priority]}
            </dd>
          </div>
        </div>
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          to="/"
        >
          До завдань
        </Link>
        <button
          className="rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          onClick={() => {
            setEditingTask(task);
            navigate("/");
          }}
          type="button"
        >
          Редагувати
        </button>
      </div>
    </article>
  );
};
