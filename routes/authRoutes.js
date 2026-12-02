const express = require("express");
const route = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");

route.post("/register", async (req, res) => {
    const { username, email, password } = req.body;
    try {
        if (!username || !email || !password) {
            return res.status(400).json({message:"All fields are required",status:400});
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({message:"User already exists",status:400});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({
            username,
            email,
            password: hashedPassword,
        });
        await user.save();
        res.status(201).json({message:"User registered successfully",status:200});
    } catch (error) {
        console.error(error);
        res.status(500).json({message:"Error registering user",status:500});
    }
});

route.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({message:"All fields are required",status:400});
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({message:"Invalid email or password",status:400});
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({message:"Invalid email or password",status:400});
        }
        res.status(200).json({message:"Login successful",status:200, user: user});

    } catch (error) {
        console.error(error);
        res.status(500).json({message:"Error logging in",status:500});
    }
});

module.exports = route;