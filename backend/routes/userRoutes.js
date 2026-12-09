const express = require("express")
const router = express.Router();



const authorizedrole=require("../middleware/rolemiddleware");
const authmiddleware = require("../middleware/authmiddleware");
const { getusers, getUserById, updateuserprofile, uploadProfilePhoto, getProfilePhoto } = require("../controller/userController");
const upload = require("../middleware/uploadimagemiddleware");

router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

router.get("/getuserbyId",
    authmiddleware,
    authorizedrole("admin"),
    getUserById
)

router.patch("/updateprofile",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);

router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);

module.exports=router;
