import express from 'express';
import { deleteStudentDetailsController, getStudentByRollNoController } from '../controller/studentController.js';

const router = express.Router();

router.get("/:rollNo", getStudentByRollNoController);
router.delete("/:rollNo", deleteStudentDetailsController);

export default router;