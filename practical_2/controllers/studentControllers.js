import expressAsyncHandler from "express-async-handler";
import studentModel from "../models/studentModel.js";
import mongoose from "mongoose";

const getStudentsListController = expressAsyncHandler(async (req, res) => {
    const students = await studentModel.find().select("-__v");
    console.log({ students });
    return res.json({ students });
});

const addNewStudentController = async (req, res) => {
    try{
        const { name, rollNo, dept } = req.body;
        const newStudent = await studentModel.create({ 
            name: name  ,
            dept: dept,
            rollNo: rollNo
        });
        console.log({ newStudent });
        return res.status(201).json({ studentDetail: newStudent });
    }
    catch(err){
        console.log({ err });
    }
}

const updateStudentDataController = async (req, res)=> {
    try{
        const userId = req.params.userId;
        const { newName } = req.body;
        console.log({ newName, userId });

        const updatedUser = await studentModel.findByIdAndUpdate(userId, {
            $set: { name: newName },
        }, { new: true });
        console.log(updatedUser);
        
        return res.json({updatedUser});
    }
    catch(err){
        console.log(err);
        
    }
}

export {
    getStudentsListController,
    addNewStudentController,
    updateStudentDataController
};