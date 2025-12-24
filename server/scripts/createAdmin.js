const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("../models/User");

mongoose.connect(process.env.MONGO_URI);

const createAdmin = async () => {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = new User({
        name: "Admin user",
        email: "admin@example.com",
        password: hashedPassword,
        role: "ADMIN",
    });

    await admin.save();
    console.log("Admin user created successfully");
    process.exit();
};

createAdmin();