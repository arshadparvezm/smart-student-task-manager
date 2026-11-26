const express = require("express")
const router = express.Router()
const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body

    const hashedPassword = await bcrypt.hash(password, 10)

const user = new User({
  name,
  email,
  password: hashedPassword
})

    await user.save()

    res.json({
      message: "User Registered Successfully"
    })
  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
})

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    console.log(email)

    const user = await User.findOne({ email })

    console.log(user)
    if (!user) {
      return res.status(400).json({
        message: "User not found"
      })
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    )

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password"
      })
    }
    
    const token = jwt.sign(
  { id: user._id },
  "mysecretkey",
  { expiresIn: "1d" }
)

res.json({
  message: "Login Successful",
  token
})

  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
})

const authMiddleware = require("../middleware/authMiddleware")

router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected Route Accessed",
    user: req.user
  })
})

module.exports = router