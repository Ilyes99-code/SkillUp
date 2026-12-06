// src/components/TaskForm.tsx
import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { ClipboardPlus, Plus, RotateCcw } from "lucide-react";
import type { NewTask } from "../types/types";

const INITIAL_FORM: NewTask = { title: "", description: "", dueDate: "", subject: "Informatique" };
const SUBJECTS = ["Informatique", "Mathématiques", "Économie", "Droit", "Biologie", "Langues"];

type FormErrors = Partial<Record<keyof NewTask, string>>;

// "en-CA" formats the local date as YYYY-MM-DD, the same format as <input type="date">
function today(): string {
  return new Date().toLocaleDateString("en-CA");
}

function validate(form: NewTask): FormErrors {
  const errors: FormErrors = {};
  if (form.title.trim() === "") errors.title = "Le titre de la tâche est obligatoire.";
  else if (form.title.trim().length < 3) errors.title = "Le titre doit contenir au moins 3 caractères.";

  if (form.description.length > 200) errors.description = "La description ne doit pas dépasser 200 caractères.";

  if (form.dueDate === "") errors.dueDate = "La date d'échéance est obligatoire.";
  else if (form.dueDate < today()) errors.dueDate = "La date d'échéance ne peut pas être dans le passé.";

  return errors;
}

interface TaskFormProps {
  onAddTask: (task: NewTask) => void;
}

function TaskForm({ onAddTask }: TaskFormProps) {
  const [formData, setFormData] = useState<NewTask>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  // One handler for every field, thanks to the "name" attribute
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = validate(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onAddTask({ ...formData, title: formData.title.trim(), description: formData.description.trim() });
    handleReset();
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <form className="card flex flex-col gap-4 p-6" onSubmit={handleSubmit} noValidate>
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-container text-primary">
          <ClipboardPlus size={20} aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-base font-semibold">Ajouter une tâche</h2>
          <p className="text-[13px] text-on-surface-variant">Définissez vos objectifs d'étude</p>
        </div>
      </div>

      <div>
        <label htmlFor="task-title" className="label">
          Titre de la tâche <span className="text-error">*</span>
        </label>
        <input
          id="task-title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="ex. Fiche synthèse : useEffect"
          className={`field ${errors.title ? "field-error" : ""}`}
        />
        {errors.title && <p className="mt-1 text-xs text-error">{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="task-description" className="label">
          Description <span className="font-normal text-on-surface-variant">(facultative)</span>
        </label>
        <textarea
          id="task-description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          placeholder="ex. Revoir le tableau de dépendances…"
          className={`field resize-none ${errors.description ? "field-error" : ""}`}
        />
        {errors.description && <p className="mt-1 text-xs text-error">{errors.description}</p>}
      </div>

      <div>
        <label htmlFor="task-due-date" className="label">
          Date d'échéance <span className="text-error">*</span>
        </label>
        <input
          id="task-due-date"
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          className={`field ${errors.dueDate ? "field-error" : ""}`}
        />
        {errors.dueDate && <p className="mt-1 text-xs text-error">{errors.dueDate}</p>}
      </div>

      <div>
        <label htmlFor="task-subject" className="label">Discipline</label>
        <select id="task-subject" name="subject" value={formData.subject} onChange={handleChange} className="field">
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-2">
        <button type="submit" className="btn btn-primary flex-1">
          <Plus size={18} aria-hidden="true" /> Ajouter la tâche
        </button>
        {/* type="button" so this button does not submit the form */}
        <button type="button" className="btn btn-ghost" onClick={handleReset} aria-label="Réinitialiser le formulaire">
          <RotateCcw size={17} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
export default TaskForm;
