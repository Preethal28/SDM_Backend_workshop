import mongoose from "mongoose"
const mongoURL ="mongodb://localhost:27017/Student"
export const connectDB=async()=>{
try{
 const mongoCon =await mongoose.connect(mongoURL)
console.log("mongoDb connected")
}catch(error){
console.log(error)
}
}

