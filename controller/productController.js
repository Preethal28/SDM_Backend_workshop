import student from "../models/student.js";
import product from "../models/product.js";


export const addProduct = async(req,res)=>{
    try{
const {pname,pprice,pimage}=req.body;
 const newproduct = await product.create({
    pname:pname,
    pprice:pprice,
    pimage:pimage
})
res.json({
    Message:"data added",
    success: true


})
    }catch{
        console.log(error);
        
        res.json({
          Message:"failed to add data ",
    success: false
    })

    }
}
export  const getProduct = async(req,res)=>{
    try {
        const products= await product.find()
        res.json({
             Message:"Data fetched",
            success:true,
            data:products
           
        })
    } catch (error) {
console.log(error)

         res.json({
            Message:"Data not fetched",
            success:false})
    }
}
export const getsingle=async(req,res)=>{
    try {
        const prodId =req.params.id;
        const prodData=await product.findById(prodId)
        res.json({
            Message:"Data fetched",
            success:true,
            dat:prodData
        })
    } catch (error) {}
           res.json({
            message:error.message,
            success:false,
           
    })
}
export const deletefproduct = async( req,res)=>{
    try {
        const proddId =req.params.Idd;
        const ProdDel=await product.findByIdAndDelete(proddId)
        res.json({
            Message:"Data deleted",
            success:true
        })
    } catch (error) {
          console.log(error)
        res.json({
          
            Message:"Data not deleted",
            success:false
        })
    }
} 
export const productUpdate= async(req,res)=>{
    try {
        const proId =req.params.idd;
        const {pname,pprice,pimage}=req.body;
const ProdUP = await product.findByIdAndUpdate(proId,{
    pname:pname,
    pprice:pprice,
    pimage:pimage
},{new: true})
 res.json({
            Message:"Data updated",
            success:true,
            data:ProdUP
        })
    } catch (error) {
        console.log(error)
        res.json({
          
            Message:error.Message,
            success:false
        })
    }
}
