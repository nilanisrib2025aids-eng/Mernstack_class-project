const express = require("express")
const router = express.Router();


const {registerUser, loginUser, getusers} = require("../controller/userController")
const authorizedrole=require("../middleware/rolemiddleware");
const authmiddleware = require("../middleware/authmiddleware");


router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/getusers",
    authmiddleware,
    authorizedrole("user"),
    getusers
);

module.exports = router;