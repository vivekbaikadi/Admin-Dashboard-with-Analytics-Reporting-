const User = require("../models/User");

exports.getAnalytics = async (req, res) => {
    const totalUsers = await User.countDocuments({ role: "USER" });
    const activeUsers = await User.countDocuments({ role: "USER", isActive: true });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todaySignups = await User.countDocuments({
        role: "USER",
        createdAt: { $gte: today }
    });

    res.json({
        totalUsers,
        activeUsers,
        todaySignups
    });
};


/**
 * Get all users (Admin only)
 */
exports.getAllUsers = async (req, res) => {
    const users = await User.find(
        { role: "USER" },
        "-password" // hide password
    ).sort({ createdAt: -1 });

    res.json(users);
};

/**
 * Block / Unblock user
 */
exports.toggleUserStatus = async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user || user.role !== "USER") {
        return res.status(404).json({ message: "User not found" });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({
        message: `User ${user.isActive ? "activated" : "blocked"} successfully`
    });
};
