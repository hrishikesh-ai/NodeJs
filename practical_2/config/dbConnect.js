import mongoose from "mongoose";

export const connectToMongoDB = async ()=> {
    await mongoose.connect("mongodb://localhost:27017/practical_2", {
        maxPoolSize: 100,
        minPoolSize: 50
    })
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));
}