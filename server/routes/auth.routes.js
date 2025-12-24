const express = require("express");
const router = express.Router();
const {
    adminLogin,
    userSignup,
    userLogin
} = require("../controllers/auth.controller");

router.post("/admin/login", adminLogin);
router.post("/user/signup", userSignup);
router.post("/user/login", userLogin);

module.exports = router;
