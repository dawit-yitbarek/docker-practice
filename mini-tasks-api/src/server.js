import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/tasksRoutes.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(cors({
    origin: true,
    credentials: true,
}));

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

app.get("/", (req, res) => res.send("API Running"));

app.listen(process.env.PORT || 5000, () =>
    console.log("Server running on port " + (process.env.PORT || 5000))
);