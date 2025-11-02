
require("dotenv").config()
const express = require("express")
const cors = require("cors")
const corsOptions = require("./config/corsOptions")
const connectDB = require("./config/dbConn")
const { mongo, default: mongoose } = require("mongoose")
const PORT = process.env.PORT || 7001
const app = express()


app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))

app.get("/", (req, res) => {
    res.send("this is the home page")
})
app.use("/api",require("./routs/authRoutes"))
app.use("/api/product",require("./routs/productsRouter"))
app.use("/api/shopping",require("./routs/shoppingCartRoutes"))

connectDB()

console.log(process.env.NODE_ENV);
mongoose.connection.once('open', () => {
    console.log('connected to mongoDB')
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
mongoose.connection.on('error',err=>{
    console.log("err",err );
})
})