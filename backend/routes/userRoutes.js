const express = require("express")
const router = express.Router();



const authorizedrole=require("../middleware/rolemiddleware");
const authmiddleware = require("../middleware/authmiddleware");
const { getusers, getUserById, updateuserprofile } = require("../controller/userController");


router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

router.get("/getuserbyId",
    authmiddleware,
    getUserById
)

router.patch("/updateprofile",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);

module.exports=router;
