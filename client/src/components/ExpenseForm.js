"use client";

import { useEffect, useState } from "react";

export default function ExpenseForm({ onAdd, onUpdate, editingExpense }) {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");

    // When editingExpense changes, pre-fill the form
    useEffect(() => {
        if (editingExpense) {
            setTitle(editingExpense.title);
            setAmount(editingExpense.amount);
            setCategory(editingExpense.category || "");
        }
    }, [editingExpense]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingExpense) {
            // UPDATE
            onUpdate(editingExpense._id, {
                title,
                amount,
                category,
            });
        } else {
            // CREATE
            onAdd({
                title,
                amount,
                category,
            });
        }

        // Clear form
        setTitle("");
        setAmount("");
        setCategory("");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-4 rounded shadow mb-6"
        >
            <h2 className="text-xl font-semibold mb-4">
                {editingExpense ? "Edit Expense" : "Add Expense"}
            </h2>

            <input
                className="border p-2 w-full mb-2"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />

            <input
                type="number"
                className="border p-2 w-full mb-2"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
            />

            <input
                className="border p-2 w-full mb-4"
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            />

            <button
                className={`px-4 py-2 rounded text-white ${editingExpense ? "bg-green-600" : "bg-blue-600"
                    }`}
            >
                {editingExpense ? "Update" : "Add"}
            </button>
        </form>
    );
}
