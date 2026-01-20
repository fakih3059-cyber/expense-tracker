import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// GET all expenses
export const getExpenses = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// CREATE expense
export const createExpense = async (expense) => {
    const response = await axios.post(API_URL, expense);
    return response.data;
};

// UPDATE expense
export const updateExpense = async (id, updatedExpense) => {
    const response = await axios.put(
        `${API_URL}/${id}`,
        updatedExpense
    );
    return response.data;
};

// DELETE expense
export const deleteExpense = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
