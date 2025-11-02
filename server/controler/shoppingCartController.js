const ShoppingCart = require("../model/ShoppingCart");

// ליצור מוצר
const addNewProduct = async (req, res) => {
    console.log("POST הגיע:", req.body);
    const username = req.user._id;
    // console.log("username", username);

    const { productId } = req.body;

    if (!productId) {
        return res.status(400).json({ message: 'productId is required' });
    }

    try {
        // בדיקה אם המוצר כבר בסל
        const product = await ShoppingCart.findOne({ user: username, product: productId });

        if (product) {
            product.amount++;
            await product.save();
           return res.status(200).json({ message: 'Product already in basket' });
        } else {
            // יצירת מוצר חדש בסל
            product = await ShoppingCart.create({
                user: username,
                product: productId
            });
            return res.status(201).json({ message: "Added to basket", product });
        }
    } catch (error) {
        console.error(" שגיאה בהוספת מוצר לסל:", error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }


};
//-----------------------------------------------------------------------

const getAllShoppingCart = async (req, res) => {
    const userId = req.user._id;
    console.log(" מביא סל של:", req.user._id);
    try {
        const shoppingCarts = await ShoppingCart.find({ user: userId }).populate('product').lean();
        // console.log("shoppingCarts", shoppingCarts);

        res.json(shoppingCarts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// למחק מוצר

const deleteShoppingCart = async (req, res) => {
    const userId = req.user._id;
    const { productId, fullDelete } = req.body;
    console.log("userId", userId, "productId", productId);

    if (!userId || !productId) {
        return res.status(400).json({ message: "חסרים נתונים למחיקה (userId או productId)" });
    }

    try {
        const deletedItem = await ShoppingCart.findById(productId)

        if (!deletedItem) {
            console.log("jjjjj");

            return res.status(404).json({ message: "לא נמצא פריט תואם למחיקה" });
        }
        if (fullDelete || deletedItem.amount === 1) {
             await deletedItem.deleteOne();

        }
        else {
            deletedItem.amount--;
            await deletedItem.save();
        }
        res.status(200).json({ message: "הפריט נמחק בהצלחה" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error });
    }
};



module.exports = { deleteShoppingCart, getAllShoppingCart, addNewProduct }
