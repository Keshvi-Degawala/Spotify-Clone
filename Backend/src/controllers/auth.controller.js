const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {

    const { username, email, password, role } = req.body

    // Check if user already exists or not
    const isUserAlreadyExists = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if(isUserAlreadyExists){
        return res.status(409).json({
            message: "User alreday exists"
        })
    }

    const user = await userModel.create({
        username, 
        email,
        password,
        role
    })

    // Create token
    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

    // Store token in cookies
    res.cookie("token", token)

    res.status(201).json({
        message: "User created successfully",
        user
    })

}

module.exports = registerUser