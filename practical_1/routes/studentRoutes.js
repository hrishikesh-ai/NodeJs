import express from "express";
import { getStudentsListController, getTeachersListController } from "../controllers/studentControllers.js";

const router = express.Router();

router.get("/students", getStudentsListController);
router.get("/teachers", getTeachersListController);

export default router;