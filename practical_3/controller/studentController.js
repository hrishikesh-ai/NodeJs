import { deleteStudentDetailsService, getStudentByRollNoService } from "../services/studentServices.js";
import expressAsyncHandler from "express-async-handler";

const getStudentByRollNoController = expressAsyncHandler(async (req , res) => {
    const rollNo = req.params.rollNo;
    const student = await getStudentByRollNoService(rollNo);
    return res.json({ student });

})
const deleteStudentDetailsController = expressAsyncHandler(async (req, res) => {
    const rollNo = req.params.rollNo;
    const student = await deleteStudentDetailsService(rollNo);
    if (student.success) return res.json({ message: `${rollNo} has been deleted` });
    else return res.json({message: `${rollNo} has not deleted`})

})

export {
    getStudentByRollNoController,
    deleteStudentDetailsController
}