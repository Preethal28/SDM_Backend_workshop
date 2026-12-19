import express from "express"
import  {addProduct,getProduct,getsingle,deletefproduct,productUpdate} from "../controller/productController.js"

const router = express.Router()

router.post("/add",addProduct)
router.get("/get",getProduct)
router.get("/sin/:id",getsingle)
router.delete("/del/:Idd", deletefproduct)
router.put("/update/:idd",productUpdate )
export default router 