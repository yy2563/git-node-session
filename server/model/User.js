const mongoose = require("mongoose")
const Schema = mongoose.Schema

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        lowercase: true,
        required:true,
        trim: true
    },
    phon: {
        type: String,
    },
    roles: {
        type: String,
        enum: ['User', 'Admin'],
        default: "User",
    },
    active: {
        type: Boolean,
        default: true,
    },
}, { timestamps: true })

module.exports = mongoose.model("User", userSchema)