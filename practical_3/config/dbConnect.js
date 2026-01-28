import mongoose from "mongoose";

const dbConnect = () => {
    return mongoose.connect("mongodb://localhost:27017/practical_2")
    .then(()=> console.log("Mongodb Connected"))
    .catch(err => console.log(err));
}
export { dbConnect };