import express from "express";
import { dbConnect } from "./config/dbConnect.js";
import studentRouter from "./routes/studentRoutes.js";

dbConnect();

const app = express();

app.get("/", (req , res) => res.json({message: "Server is Running"}))
app.use("/student", studentRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));