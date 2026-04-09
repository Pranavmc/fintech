import { useEffect, useState } from "react";
import { ExpenseForm } from "../components/ExpenseForm";
import { ExpenseTable } from "../components/ExpenseTable";
import { api } from "../lib/api";
import { useAuth } from "../state/AuthContext";

const PAGE_SIZE = 10;

export const ExpensesPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState("");
  const [editingExpense, setEditingExpense] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const { user } = useAuth();

  const fetchExpenses = async () => {
    const response = await api.get("/expenses");
    setExpenses(response.data);
    setCurrentPage(1);
  };

  useEffect(() => {
    fetchExpenses().catch((requestError) => {
      setError(requestError.response?.data?.message ?? "Failed to load expenses");
    });
  }, []);

  const createExpense = async (formData) => {
    if (editingExpense) {
      await api.put(`/expenses/${editingExpense.id}`, {
        amount: Number(formData.get("amount")),
        category: formData.get("category"),
        timestamp: new Date(formData.get("timestamp")).toISOString(),
        description: formData.get("description")
      });
      setEditingExpense(null);
    } else {
      const res = await api.post("/expenses", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      await fetchExpenses();
      return res.data; // return to form for suggestions/duplicate warning
    }
    await fetchExpenses();
  };

  const deleteExpense = async (id) => {
    await api.delete(`/expenses/${id}`);
    if (editingExpense?.id === id) {
      setEditingExpense(null);
    }
    await fetchExpenses();
  };

  const reviewExpense = async (id, action) => {
    await api.post(`/expenses/${id}/${action}`, {});
    await fetchExpenses();
  };

  const totalPages = Math.max(1, Math.ceil(expenses.length / PAGE_SIZE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedExpenses = expenses.slice((safeCurrentPage - 1) * PAGE_SIZE, safeCurrentPage * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[minmax(360px,420px)_minmax(0,1fr)]">
        <section className="glass-card self-start rounded-[2rem] p-5">
          <h2 className="text-2xl font-semibold text-white">
            {editingExpense ? "Edit encrypted expense" : "Encrypted expense submission"}
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Sensitive fields are encrypted before persistence and routed through approval policy logic.
          </p>
          <div className="mt-5">
            <ExpenseForm
              onSubmit={createExpense}
              initialData={editingExpense}
              submitLabel={editingExpense ? "Save Changes" : "Submit Expense"}
            />
          </div>
        </section>

        <section className="glass-card min-w-0 rounded-[2rem] p-5">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Expense ledger</h2>
              <p className="text-sm text-slate-400">Risk scored, approval tracked, refreshes on demand</p>
            </div>
            <button
              onClick={fetchExpenses}
              className="rounded-2xl border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100"
            >
              Refresh
            </button>
          </div>
          {error ? <p className="mb-3 text-sm text-rose-300">{error}</p> : null}
          <ExpenseTable
            expenses={expenses}
            currentUser={user}
            canReview={user?.role === "Admin" || user?.role === "Manager"}
            onApprove={(id) => reviewExpense(id, "approve")}
            onReject={(id) => reviewExpense(id, "reject")}
            onEdit={setEditingExpense}
            onDelete={deleteExpense}
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(Math.min(Math.max(page, 1), totalPages))}
            pageSize={PAGE_SIZE}
            offset={(safeCurrentPage - 1) * PAGE_SIZE}
          />
        </section>
      </div>
    </div>
  );
};
