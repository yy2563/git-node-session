const mongoose = require("mongoose")
const Schema = mongoose.Schema

const productSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: String,
        required: true,
    },
    imageUrl: {
        type: String,   // שדה שמכיל את כתובת התמונה
        required: false
    }

}, { timestamps: true })

module.exports = mongoose.model("product", productSchema)