import express from "express";
import { aboutController, getCollegeDetailsController } from "../controllers/userController.js";

const router = express.Router();

router.get("/", aboutController);
router.get("/get-college-details", getCollegeDetailsController);

export default router;