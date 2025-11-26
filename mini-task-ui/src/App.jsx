import { useState, useEffect } from "react";
import { protectedApi, publicApi } from "./components/Api"

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");

  // Fetch tasks on login
  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  const register = async () => {
    const res = await publicApi.post(`/auth/register`, { email, password, });
    const data = await res.data;
    setToken(data.token);
    localStorage.setItem("token", data.token);
  };

  const login = async () => {
    const res = await publicApi.post(`/auth/login`, { email, password });

    const data = await res.data;
    setToken(data.token);
    localStorage.setItem("token", data.token);
  };

  const fetchTasks = async () => {
    const res = await protectedApi.get(`/tasks`);
    const data = await res.data;
    setTasks(data);
  };

  const addTask = async () => {
    await protectedApi.post(`/tasks`, { title: taskTitle });
    setTaskTitle("");
    fetchTasks();
  };

  const toggleTask = async (id, completed) => {
    await protectedApi.put(`/tasks/${id}`, { completed: !completed });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await protectedApi.delete(`/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
      <h2>Mini Tasks UI</h2>

      {/* AUTH SECTION */}
      {!token && (
        <>
          <h3>Register / Login</h3>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          /><br /><br />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          /><br /><br />

          <button onClick={register}>Register</button>
          <button onClick={login} style={{ marginLeft: 10 }}>Login</button>
        </>
      )}

      {/* TASK SECTION */}
      {token && (
        <>
          <h3>Your Tasks</h3>

          <button onClick={() => { localStorage.removeItem("token"); setToken(""); }}>
            Logout
          </button>

          <br /><br />

          {/* Add Task */}
          <input
            placeholder="Task Title"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
          />
          <button onClick={addTask}>Add</button>

          <ul>
            {tasks.map((t) => (
              <li key={t.id} style={{ marginTop: 10 }}>
                <span
                  onClick={() => toggleTask(t.id, t.completed)}
                  style={{
                    textDecoration: t.completed ? "line-through" : "none",
                    cursor: "pointer",
                  }}
                >
                  {t.title}
                </span>
                <button
                  onClick={() => deleteTask(t.id)}
                  style={{ marginLeft: 10, color: "red" }}
                >
                  X
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}