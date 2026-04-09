export const ExpenseTable = ({
  expenses,
  onApprove,
  onReject,
  onEdit,
  onDelete,
  canReview,
  currentUser,
  currentPage = 1,
  totalPages = 1,
  onPageChange = () => {},
  pageSize = 10,
  offset = 0
}) => (
  <div id="duplicates" className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
    <div className="max-h-[520px] overflow-x-auto overflow-y-auto">
      <table className="w-full min-w-[1040px] divide-y divide-white/10 text-left text-sm">
        <thead className="bg-white/[0.05] text-slate-300">
          <tr>
          {["#", "Employee", "Category", "Amount", "Status", "Risk", "Flags", "Timestamp", "Actions"].map((header) => (
            <th key={header} className="px-4 py-3 font-medium">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-white/5">
        {expenses.map((expense, index) => (
          <tr key={expense.id} className="bg-white/[0.02]">
            <td className="px-4 py-4 text-slate-400">{offset + index + 1}</td>
            <td className="px-4 py-4 text-white/95">{expense.userId?.name ?? "You"}</td>
            <td className="px-4 py-4">{expense.category}</td>
            <td className="whitespace-nowrap px-4 py-4">${Number(expense.amount).toLocaleString()}</td>
            <td className="px-4 py-4">{expense.status}</td>
            <td className="px-4 py-4">
              <span
                className={`rounded-full px-3 py-1 text-xs ${
                  expense.riskScore >= 70
                    ? "bg-rose-500/20 text-rose-200"
                    : expense.riskScore >= 40
                      ? "bg-amber-500/20 text-amber-200"
                      : "bg-emerald-500/20 text-emerald-200"
                }`}
              >
                {expense.riskScore}
              </span>
            </td>
              <td className="px-4 py-4">
                {expense.possibleDuplicate ? (
                  <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs text-amber-100">Duplicate?</span>
                ) : (
                  <span className="text-slate-400 text-xs">Clean</span>
                )}
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-slate-200">{new Date(expense.timestamp).toLocaleString()}</td>
              <td className="whitespace-nowrap px-4 py-4">
              {canReview && expense.status === "Pending" ? (
                <div className="flex gap-2">
                  <button onClick={() => onApprove(expense.id)} className="rounded-xl bg-emerald-400/15 px-3 py-2 text-emerald-100">
                    Approve
                  </button>
                  <button onClick={() => onReject(expense.id)} className="rounded-xl bg-rose-400/15 px-3 py-2 text-rose-100">
                    Reject
                  </button>
                </div>
              ) : currentUser && expense.status !== "Approved" && (currentUser.role === "Admin" || currentUser.id === expense.userId?._id || currentUser.id === expense.userId?.id) ? (
                <div className="flex gap-2">
                  <button onClick={() => onEdit(expense)} className="rounded-xl bg-cyan-400/15 px-3 py-2 text-cyan-100">
                    Edit
                  </button>
                  <button onClick={() => onDelete(expense.id)} className="rounded-xl bg-rose-400/15 px-3 py-2 text-rose-100">
                    Delete
                  </button>
                </div>
              ) : (
                <span className="text-slate-400">No action</span>
              )}
            </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-sm text-slate-200">
      <span>
        Page <span className="text-white">{currentPage}</span> of <span className="text-white">{totalPages}</span>
      </span>
      <div className="flex flex-wrap items-center gap-3 text-base">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="text-cyan-200 disabled:opacity-40"
        >
          Prev
        </button>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: Math.min(totalPages, 10) }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={page === currentPage ? "font-semibold text-white" : "text-cyan-200 hover:text-cyan-100"}
            >
              {page}
            </button>
          ))}
          {totalPages > 10 ? <span className="text-slate-400">…</span> : null}
        </div>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="text-cyan-200 disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  </div>
);
