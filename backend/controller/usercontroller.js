const User = require("../models/user")


const getusers = async(req,res) => {
    try{
        const users = await User.find().select("-password")
        res.status(200).json({
            success: true,
            message: "data fetched",
            data: users
        })
    } catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getUserById=async(req,res)=>{
    try{
        const userid=await User.findById(req.user.id).select("-password")
        res.status(200).json({
            success:true,
            message:"Data Fetched Successfully",
            data:userid
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

module.exports={getusers, getUserById};