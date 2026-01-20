import expressAsyncHandler from "express-async-handler";

const aboutController = expressAsyncHandler(async (req, res) => res.send("This is About Page"));

const getCollegeDetailsController = expressAsyncHandler(async (req, res) => {
    return res.json({ 
        collegeName: "VESASC",
        deptName: "Computer Science",
        city: "Mumbai",
        yearOfEstablishment: "1550"
    });
})

export {
    aboutController,
    getCollegeDetailsController
};