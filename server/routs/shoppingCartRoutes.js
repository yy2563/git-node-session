const express = require("express")
const router = express.Router()
const shoppingCartController = require("../controler/shoppingCartController")
const verifyJWT = require("../middleware/verifyJWT");
router.use(verifyJWT)
router.get("/get",shoppingCartController.getAllShoppingCart)
router.delete("/delete",shoppingCartController.deleteShoppingCart)
router.post("/add", shoppingCartController.addNewProduct)

module.exports=router

