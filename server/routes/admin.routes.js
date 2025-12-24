const express = require("express");
const router = express.Router();
const {
    getAnalytics,
    getAllUsers,
    toggleUserStatus
} = require("../controllers/admin.controller");
const auth = require("../middleware/auth.middleware");
const isAdmin = require("../middleware/role.middleware");

router.get("/analytics", auth, isAdmin, getAnalytics);
router.get("/users", auth, isAdmin, getAllUsers);
router.patch("/users/:id/toggle", auth, isAdmin, toggleUserStatus);

module.exports = router;
