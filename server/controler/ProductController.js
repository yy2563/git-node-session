const Products = require("../model/Product")

//להציג הכלל 1
const getProduct = async (req, res) => {
    const AllProducts = await Products.find().lean()
    return res.json(AllProducts)
}

//ליצור מוצר חדשש 2
const createNewProduct = async (req, res) => {
    const {  name, price, imageUrl } = req.body
    // if (!id) {
    //     return res.status(400).json({ message: 'id content is required' })
    // }
    const Product = await Products.create({ name, price, imageUrl })
    if (Product)
        return res.status(200).json({ message: 'Product created' })
    else
        return ({ message: 'Invalid product' })
}

// למחוק מוצר 3
const mongoose = require("mongoose");

const deleteProduct = async (req, res) => {
    const { id } = req.params;

    // בדיקת תקינות ObjectId לפני השאילתה
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "המזהה שסופק אינו תקני (ObjectId לא חוקי)" });
    }

    const product = await Products.findById(id);
    if (!product) {
        return res.status(404).json({ message: "המוצר לא נמצא" });
    }

    const result = await Products.deleteOne({ _id: id });
    return res.status(200).json({ message: "המוצר נמחק", result });
};

// const deleteProduct = async (req, res) => {
//     const { id } = req.params
//     if (!id)
//         return res.status(400).json({ message: 'No Id Find' })
//     const deleteP=await Products.findById(id)
//     const result= await Products.deleteOne(deleteP)
//     res.send(" delete") 
//     res.json(result)
   
// }
// למצא לפי אידי מסויים 4
const getProductById = async (req, res) => {
    const { id } = req.params
    if (!id)
        
        return res.status(400).json({ message: 'No Id Find' })
    const productId = await Products.findById(id)
    return res.json(productId)
}
//לעדכן מוצר 6
const updateProducts=async (req,res)=>{
    const{id}=req.params
    const { name, price, imageUrl } = req.body
   if(!id)
    return res.status(400).send({message:'No Id Find'})

        const updatedProduct = await Products.findByIdAndUpdate(
            id,
            { name, price, imageUrl },
            { new: true } // מחזיר את המוצר לאחר העדכון
        )

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' })
        }

        res.status(200).json({ message: 'Product updated', product: updatedProduct })
}
// מיצאים את כל הפונקציות ומשתמשים בהם בראוטר
module.exports={createNewProduct,deleteProduct,getProduct,getProductById,updateProducts}




