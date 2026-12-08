const bcrypt = require('bcrypt')
const users = []

const getUser = async (req, res) => {
    const { email, password } = req.body
    try {
        const matchingUser = users.find(user => user.email === email)
        
        if (!matchingUser) {
            return res.status(404).json({
                success: false, 
                message: "User not found"
            })
        }

        const isCorrect = await bcrypt.compare(password, matchingUser.hashpassword)
        
        if (isCorrect) {
            return res.status(200).send("Login successful!");
        } else {
            return res.status(401).send("Invalid credentials.");
        }
        
    } catch (err) {
        if (!res.headersSent) {
            res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }
}

const createUser = async (req, res) => {
    const { fullName, email, role, password } = req.body
    try {
        const isMatch = users.find(user => user.email === email)
        if (isMatch) {
            // Standardizing on a JSON block response format
            return res.status(400).json({
                success: false,
                message: "The email already exists"
            })
        }

        const hashpassword = await bcrypt.hash(password, 10)
        
        users.push({
            fullName, 
            email, 
            role, 
            hashpassword
        })
        
        return res.status(201).json({
            success: true,
            message: "Created successfully",
            user: {
                fullName,
                email,
                role
            }
        })

    } catch (err) {
        if (!res.headersSent) {
            res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }
}

const getUsers = (req, res) => {
    res.status(200).json({
        users
    })
}

module.exports = {
    getUser, 
    createUser, 
    getUsers,
    users
}