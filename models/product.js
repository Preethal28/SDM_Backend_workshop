import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    pname : {type:String},
    pprice : {type:Number},
    pimage :{type:String}
})
export default mongoose.model("Product",ProductSchema)