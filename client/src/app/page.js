"use client";

import { useEffect, useState } from "react";
import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "../services/expenseApi";

import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

export default function Home() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    const data = await getExpenses();
    setExpenses(data);
  };

  const addExpense = async (expense) => {
    await createExpense(expense);
    loadExpenses();
  };

  const editExpense = (expense) => {
    setEditingExpense(expense);
  };

  const updateExpenseHandler = async (id, updatedData) => {
    await updateExpense(id, updatedData);
    setEditingExpense(null);
    loadExpenses();
  };

  const removeExpense = async (id) => {
    await deleteExpense(id);
    loadExpenses();
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Expense Tracker
        </h1>

        <ExpenseForm
          onAdd={addExpense}
          onUpdate={updateExpenseHandler}
          editingExpense={editingExpense}
        />

        <ExpenseList
          expenses={expenses}
          onDelete={removeExpense}
          onEdit={editExpense}
        />
      </div>
    </main>
  );
}
