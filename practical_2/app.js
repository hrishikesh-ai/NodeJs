import express from "express";
import userRouter from "./routes/userRoutes.js";
import studentRouter from "./routes/studentRoutes.js";
import { httpLogger } from "./middlewares/logger.js";
import libraryRoutes from "./routes/libraryRoutes.js";
import { connectToMongoDB } from "./config/dbConnect.js";

const app = express();

await connectToMongoDB();

app.use(express.json());
app.use(httpLogger);
app.use("/about", userRouter);
app.use("/students", studentRouter);
app.use(libraryRoutes);

app.get("/", (req, res) => res.json({ message: "Server is Running" }));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));