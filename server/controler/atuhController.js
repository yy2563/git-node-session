const User = require("../model/User")
const bcrypt = require('bcrypt')
const jwt = require("jsonwebtoken")

const login = async (req, res) => {
    const { username, password } = req.body
    if (!username || !password)
        return res.status(400).json({ message: ' נתונים חובה' })
    const foundUser = await User.findOne({ username }).lean()
    if (!foundUser || !foundUser.active)
        return res.status(400).json({ message: 'משתמש לא מורשה' })
    const match = await bcrypt.compare(password, foundUser.password)
    if (!match)
        return res.status(400).json({ message: ' שגיאה' })
    // res.send("login in")
// console.log(require('crypto').randomBytes(64).toString('hex'))   // יצירת הטוקן

    const userInfo={_id:foundUser._id,name:foundUser.name,rolse:foundUser.roles,username:foundUser.username,email:foundUser.email}
    const token=jwt.sign(userInfo,process.env.TOKEN_SECRET)
    res.json({ message: 'Login successful', token });
}


const register = async (req, res) => {
    const { username, password, name, email, phon,roles } = req.body
    if (!username || !password || !name || !email)
        return res.status(400).json({ message: 'נתונים חובה' })
    const duplicate = await User.findOne({ username }).lean()
    if (duplicate)
        return res.status(400).json({ message: 'שם משתמש קיים' })

    const hashedPwd = await bcrypt.hash(password, 10)
    const UserOb = { username, password: hashedPwd, name, email, phon,roles }
    const user = await User.create(UserOb)
        res.status(201).json({ message: 'נרשמת בהצלחה', user });

}

module.exports = { login, register }