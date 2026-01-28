import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    rollNo: {
        type: Number,
        required: true,
        unique: true
    },
    dept: {
        type: String,
        required: true
    }
});

export default mongoose.model("students", studentSchema);