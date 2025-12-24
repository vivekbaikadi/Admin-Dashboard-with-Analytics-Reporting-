const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/**
 * ADMIN LOGIN
 */
exports.adminLogin = async (req, res) => {
    const { email, password } = req.body;

    const admin = await User.findOne({ email, role: "ADMIN" });
    if (!admin) {
        return res.status(401).json({ message: "Admin not found" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
        { id: admin._id, role: admin.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.json({ token, user: admin });
};

/**
 * USER SIGNUP
 */
exports.userSignup = async (req, res) => {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
        return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "USER"
    });

    res.status(201).json({ message: "User registered successfully" });
};

/**
 * USER LOGIN
 */
exports.userLogin = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email, role: "USER" });
    if (!user) {
        return res.status(401).json({ message: "User not found" });
    }

    if (!user.isActive) {
        return res.status(403).json({ message: "User account is blocked" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.json({ token, user });
};
