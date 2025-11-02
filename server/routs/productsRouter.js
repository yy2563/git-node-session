const express = require("express")
const router = express.Router()
const shoppingCartController = require("../controler/ProductController")
const verifyJWT = require("../middleware/verifyJWT");
router.use(verifyJWT)
// להוסיף  מידלוויר
router.get("/get", shoppingCartController.getProduct)


router.get("/find/:id", shoppingCartController.getProductById)
router.post("/add",shoppingCartController.createNewProduct)
router.delete("/delete/:id", shoppingCartController.deleteProduct)
router.put("/update/:id", shoppingCartController.updateProducts)

module.exports=router

