const express = require("express")
const verifyJWT=require("../middleware/verifyJWT")
const router = express.Router()
const atuhController = require("../controler/atuhController")


router.post("/login", atuhController.login)
router.post("/register", atuhController.register)
module.exports = router

