const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        minlength:[3,"Name must contain min 0f 3 char"],
        required:true
    },
    email:{
        type:String,
        required:[true,"Email is Required"],
        unique:true,
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:[true,"Password is Required"],
        minlength:[8,"Must must contain atleast 8 character"]
    },
    age:{
        type:Number,
        required:true,
        min:18
    },
    role:{
        type:String,
        default:"user"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})

module.exports=mongoose.model("User",userSchema);