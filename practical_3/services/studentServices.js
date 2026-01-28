import studentModel from "../model/studentModel.js";

const getStudentByRollNoService = async (rollNo) => {
    const student = await studentModel.findOne({ rollNo });
    return student;
}
const deleteStudentDetailsService = async (rollNo) => {
    const student = await studentModel.deleteOne({ rollNo });
    if (student.deletedCount===1) return {
            success: true,
            rollNo
        }
    
    else return {
            success: false,
            rollNo
        }
}

export {
    getStudentByRollNoService,
    deleteStudentDetailsService,
}