const express = require("express")
const {registerUser, loginUser, logoutUser} = require("../controllers/user.controllers.js")
const router = express.Router();

router.post("/register", registerUser)
router.get("/login",loginUser)
router.get("/logout",logoutUser)

module.exports = router;