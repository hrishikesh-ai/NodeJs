import express from "express";
import { 
    libraryController, 
    bookController, 
    getLibraryDetailsController, 
    getBookDetailsController 
} from "../controllers/libraryControllers.js";

const router = express.Router();

router.get("/book", bookController);
router.get("/book/get-book-details", getBookDetailsController);
router.get("/library", libraryController);
router.get("/library/get-library-details", getLibraryDetailsController);

export default router; 