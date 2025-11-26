import { pool } from "../config/db.js";

export const getTasks = async (req, res) => {
    const { id } = req.user;
    const result = await pool.query(
        "SELECT * FROM tasks WHERE user_id = $1",
        [id]
    );
    console.log("Tasks retrieved for user:", result.rows);
    res.json(result.rows);
};

export const createTask = async (req, res) => {
    const { id } = req.user;
    const { title } = req.body;

    const result = await pool.query(
        "INSERT INTO tasks (user_id, title) VALUES ($1, $2) RETURNING *",
        [id, title]
    );
    console.log("Task created:", result.rows[0]);
    res.json(result.rows[0]);
};

export const updateTask = async (req, res) => {
    const { id: userId } = req.user;
    const { id } = req.params;
    const { completed } = req.body;

    const result = await pool.query(
        "UPDATE tasks SET completed=$1 WHERE id=$2 AND user_id=$3 RETURNING *",
        [completed, id, userId]
    );
    console.log("Task updated:", result.rows[0]);
    res.json(result.rows[0]);
};

export const deleteTask = async (req, res) => {
    const { id: userId } = req.user;
    const { id } = req.params;

    await pool.query("DELETE FROM tasks WHERE id=$1 AND user_id=$2", [
        id,
        userId,
    ]);
    console.log("Task deleted:", id);
    res.json({ message: "Deleted" });
};