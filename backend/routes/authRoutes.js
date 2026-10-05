const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();


// ================================
// TEST ROUTE
// ================================

router.get("/test", (req, res) => {
    res.json({
        message: "Auth route is working ✅"
    });
});


// ================================
// REGISTER
// ================================

router.post("/register", async (req, res) => {
    try {
        const { name, email, mobile, password } = req.body;

        if (!name || !password || (!email && !mobile)) {
            return res.status(400).json({
                message:
                    "Name, password and email or mobile are required"
            });
        }

        const existingUser = await User.findOne({
            $or: [
                ...(email
                    ? [{ email: email.toLowerCase().trim() }]
                    : []),

                ...(mobile
                    ? [{ mobile: mobile.trim() }]
                    : [])
            ]
        });

        if (existingUser) {
            return res.status(400).json({
                message:
                    "Email or mobile already registered"
            });
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user = await User.create({
            name: name.trim(),

            email: email
                ? email.toLowerCase().trim()
                : undefined,

            mobile: mobile
                ? mobile.trim()
                : undefined,

            password: hashedPassword
        });

        res.status(201).json({
            message: "Registration successful",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                mobile: user.mobile,
                role: user.role
            }
        });

    } catch (error) {
        console.error(
            "Registration error:",
            error
        );

        res.status(500).json({
            message: "Server error"
        });
    }
});


// ================================
// LOGIN
// ================================

router.post("/login", async (req, res) => {
    try {
        const {
            email,
            mobile,
            password
        } = req.body;

        if ((!email && !mobile) || !password) {
            return res.status(400).json({
                message:
                    "Email or mobile and password are required"
            });
        }

        const user = await User.findOne(
            email
                ? {
                    email:
                        email.toLowerCase().trim()
                }
                : {
                    mobile: mobile.trim()
                }
        );

        if (!user) {
            return res.status(401).json({
                message:
                    "Invalid email/mobile or password"
            });
        }

        const passwordMatch =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!passwordMatch) {
            return res.status(401).json({
                message:
                    "Invalid email/mobile or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "1d"
            }
        );

        res.json({
            message: "Login successful",

            token,

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                mobile: user.mobile,
                role: user.role
            }
        });

    } catch (error) {
        console.error(
            "Login error:",
            error
        );

        res.status(500).json({
            message: "Server error"
        });
    }
});


// ================================
// UPDATE PROFILE
// ================================

router.put("/profile/:id", async (req, res) => {
    try {
        const {
            name,
            mobile
        } = req.body;


        // Validate fields

        if (!name || !mobile) {
            return res.status(400).json({
                message:
                    "Name and mobile are required"
            });
        }


        // Check whether mobile number
        // already belongs to another user

        const existingUser =
            await User.findOne({
                mobile: mobile.trim(),

                _id: {
                    $ne: req.params.id
                }
            });


        if (existingUser) {
            return res.status(400).json({
                message:
                    "Mobile number already registered"
            });
        }


        // Update user

        const user =
            await User.findByIdAndUpdate(
                req.params.id,

                {
                    name: name.trim(),
                    mobile: mobile.trim()
                },

                {
                    new: true,
                    runValidators: true
                }
            );


        if (!user) {
            return res.status(404).json({
                message:
                    "User not found"
            });
        }


        // Send updated user

        res.json({
            message:
                "Profile updated successfully",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                mobile: user.mobile,
                role: user.role
            }
        });

    } catch (error) {

        console.error(
            "Profile update error:",
            error
        );

        res.status(500).json({
            message:
                "Failed to update profile"
        });
    }
});


// ================================
// EXPORT ROUTER
// ================================

module.exports = router;