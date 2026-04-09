import { useEffect, useState } from "react";

const initialState = {
  amount: "",
  category: "Travel",
  timestamp: new Date().toISOString().slice(0, 16),
  description: ""
};

export const ExpenseForm = ({ onSubmit, initialData = null, submitLabel = "Submit Expense" }) => {
  const [form, setForm] = useState(initialState);
  const [file, setFile] = useState(null);
  const [suggestedCategory, setSuggestedCategory] = useState(null);
  const [duplicateWarning, setDuplicateWarning] = useState(false);

  useEffect(() => {
    if (!initialData) {
      setForm(initialState);
      return;
    }

    setForm({
      amount: initialData.amount,
      category: initialData.category,
      timestamp: new Date(initialData.timestamp).toISOString().slice(0, 16),
      description: initialData.description
    });
  }, [initialData]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    if (file) {
      payload.append("receipt", file);
    }
    const result = await onSubmit(payload);
    setSuggestedCategory(result?.suggestedCategory ?? null);
    setDuplicateWarning(Boolean(result?.possibleDuplicate));
    setForm(initialState);
    setFile(null);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
      {[
        ["amount", "Amount", "number"],
        ["category", "Category", "text"],
        ["timestamp", "Timestamp", "datetime-local"]
      ].map(([name, label, type]) => (
        <label key={name} className="block min-w-0 text-sm text-slate-200">
          <span className="mb-2 block">{label}</span>
          <div className="flex items-center gap-2">
            <input
              required
              type={type}
              value={form[name]}
              onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))}
              className="w-full min-w-0 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none ring-0"
            />
            {name === "category" && suggestedCategory ? (
              <button
                type="button"
                onClick={() => setForm((current) => ({ ...current, category: suggestedCategory }))}
                className="rounded-2xl border border-cyan-300/40 bg-cyan-300/10 px-3 py-2 text-xs text-cyan-100"
              >
                Use “{suggestedCategory}”
              </button>
            ) : null}
          </div>
        </label>
      ))}
      <label className="block min-w-0 text-sm text-slate-200 md:col-span-2">
        <span className="mb-2 block">Description</span>
        <textarea
          required
          rows="4"
          value={form.description}
          onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
          className="w-full min-w-0 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white"
        />
      </label>
      <label className="block min-w-0 text-sm text-slate-200 md:col-span-2">
        <span className="mb-2 block">Receipt</span>
        <input
          type="file"
          accept="image/*,.pdf"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          className="w-full min-w-0 rounded-2xl border border-dashed border-cyan-300/25 bg-cyan-300/5 px-4 py-3 text-cyan-100"
        />
      </label>
      <button
        type="submit"
        className="md:col-span-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 px-5 py-3 font-medium text-slate-950 shadow-neon"
      >
        {submitLabel}
      </button>

      {duplicateWarning ? (
        <div className="md:col-span-2 rounded-2xl border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">
          Possible duplicate receipt detected. Please double-check before submitting.
        </div>
      ) : null}
    </form>
  );
};
