// const User = require("./models/users")
// const bcrypt=require("bcrypt")
// const createAdmin = async (req, res) => {
//     const existingAdmin = await User.findOne({ roles:'Admin' })
//     if (existingAdmin)
//         return
//     const password=await bcrypt.hash("215861006",10)
//     const addAdmin = await User.create({
//         name: "yael yagen",
//         userName: "yael yagen",
//         password:password,
//         email: "ay5862408@gmail.com",
//         roles: "Admin" 
//     })  
// }
// module.exports=createAdmin
//להכניס מנהל בסמינר