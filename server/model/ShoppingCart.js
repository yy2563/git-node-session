const mongoose = require("mongoose")
const Schema = mongoose.Schema

const ShoppingCartSchema = new Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    product:
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'product'
    },
    amount:{
        type:String,
        default:1
    }

}, { timestamps: true })


module.exports = mongoose.model("ShoppingCart", ShoppingCartSchema)
