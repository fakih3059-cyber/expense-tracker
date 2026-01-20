"use client";

export default function ExpenseList({ expenses, onDelete, onEdit }) {
    return (
        <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-semibold mb-4">Expenses</h2>

            {expenses.length === 0 && (
                <p className="text-gray-500">No expenses yet</p>
            )}

            <ul>
                {expenses.map((expense) => (
                    <li
                        key={expense._id}
                        className="flex justify-between items-center border-b py-2"
                    >
                        <span>
                            {expense.title} – ₹{expense.amount}
                        </span>

                        <div className="space-x-3">
                            <button
                                onClick={() => onEdit(expense)}
                                className="text-blue-600"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => onDelete(expense._id)}
                                className="text-red-600"
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
