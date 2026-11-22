import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useTaskContext } from "../hooks/useTaskContext";
import type { ITask } from "../types/ITask";

const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Введіть назву завдання.")
    .max(100, "Назва має містити не більше 100 символів."),
  description: z
    .string()
    .trim()
    .max(300, "Опис має містити не більше 300 символів."),
  category: z.enum(["Study", "Home", "Work", "Misc"]),
  priority: z.enum(["low", "medium", "high"]),
});

type TaskFormValues = z.infer<typeof taskSchema>;

const defaultValues: TaskFormValues = {
  title: "",
  description: "",
  category: "Study",
  priority: "medium",
};

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

interface TaskFormFieldsProps {
  editingTask: ITask | null;
  onAddTask: (task: Omit<ITask, "id" | "completed">) => Promise<boolean>;
  onUpdateTask: (task: ITask) => Promise<boolean>;
  onCancelEdit: () => void;
}

const TaskFormFields = ({
  editingTask,
  onAddTask,
  onUpdateTask,
  onCancelEdit,
}: TaskFormFieldsProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: editingTask
      ? {
          title: editingTask.title,
          description: editingTask.description,
          category: editingTask.category,
          priority: editingTask.priority,
        }
      : defaultValues,
  });

  const onSubmit = async (values: TaskFormValues) => {
    if (editingTask) {
      await onUpdateTask({
        ...editingTask,
        ...values,
        completed: editingTask.completed,
      });
      return;
    }

    if (await onAddTask(values)) reset(defaultValues);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-bold text-slate-900">
        {editingTask
          ? "Редагувати навчальне завдання"
          : "Додати навчальне завдання"}
      </h2>
      <form
        className="mt-4 space-y-4"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <div>
          <label
            className="text-sm font-medium text-slate-700"
            htmlFor="task-title"
          >
            Назва <span className="text-rose-600">*</span>
          </label>
          <input
            className={fieldClassName}
            id="task-title"
            maxLength={100}
            placeholder="Наприклад, опрацювати React Hooks"
            {...register("title")}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "task-title-error" : undefined}
          />
          {errors.title && (
            <p className="mt-1 text-sm text-rose-700" id="task-title-error">
              {errors.title.message}
            </p>
          )}
        </div>
        <div>
          <label
            className="text-sm font-medium text-slate-700"
            htmlFor="task-description"
          >
            Опис
          </label>
          <textarea
            className={`${fieldClassName} min-h-20 resize-y`}
            id="task-description"
            maxLength={300}
            placeholder="Коротко опишіть, що потрібно зробити"
            rows={2}
            {...register("description")}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "task-description-error" : undefined
            }
          />
          {errors.description && (
            <p
              className="mt-1 text-sm text-rose-700"
              id="task-description-error"
            >
              {errors.description.message}
            </p>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              className="text-sm font-medium text-slate-700"
              htmlFor="task-category"
            >
              Категорія
            </label>
            <select
              className={fieldClassName}
              id="task-category"
              {...register("category")}
              aria-invalid={Boolean(errors.category)}
            >
              <option value="Study">Навчання</option>
              <option value="Home">Дім</option>
              <option value="Work">Робота</option>
              <option value="Misc">Інше</option>
            </select>
          </div>
          <div>
            <label
              className="text-sm font-medium text-slate-700"
              htmlFor="task-priority"
            >
              Пріоритет
            </label>
            <select
              className={fieldClassName}
              id="task-priority"
              {...register("priority")}
              aria-invalid={Boolean(errors.priority)}
            >
              <option value="low">Низький</option>
              <option value="medium">Середній</option>
              <option value="high">Високий</option>
            </select>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting
              ? "Збереження…"
              : editingTask
                ? "Зберегти зміни"
                : "Додати завдання"}
          </button>
          {editingTask && (
            <button
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-60 sm:w-auto"
              disabled={isSubmitting}
              onClick={onCancelEdit}
              type="button"
            >
              Скасувати
            </button>
          )}
        </div>
      </form>
    </section>
  );
};

interface TaskFormProps {
  onAddTask: (task: Omit<ITask, "id" | "completed">) => Promise<boolean>;
  onUpdateTask: (task: ITask) => Promise<boolean>;
}

export const TaskForm = ({ onAddTask, onUpdateTask }: TaskFormProps) => {
  const { editingTask, setEditingTask } = useTaskContext();

  return (
    <TaskFormFields
      key={editingTask?.id ?? "new-task"}
      editingTask={editingTask}
      onAddTask={onAddTask}
      onUpdateTask={onUpdateTask}
      onCancelEdit={() => setEditingTask(null)}
    />
  );
};
