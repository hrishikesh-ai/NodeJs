import express from "express";
import { getStudentsListController, addNewStudentController, updateStudentDataController } from "../controllers/studentControllers.js";

const router = express.Router();

router.get("/", getStudentsListController);
router.post("/add-new-student", addNewStudentController);
router.patch("/update-student-data/:userId", updateStudentDataController);

export default router;