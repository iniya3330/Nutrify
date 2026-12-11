const mongoose=require('mongoose')
//schema creation
let userschema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name Is Required"],
        minlength:[3,"Enter Atleast 3 characters"]
    },
    age:{
        type:Number,
        required:[true,"Age Is Required"],
        min:[16,"Age Should Be Atleast 16"],
    },
    email:{
        type:String,
        unique:[true,"Email Already registered"],
        required:[true,"please Enter Email Id"]
    },
    password:{
        type:String,
        required:[true,"Password Is Required"],
        minlength:[8, "Min char Are required"]
    },
    height:{
        type:Number,
        required:[true,"Height Is required"],
    },
    weight:{
        type:Number,
         required:[true,"Weight Is required"],
    },
    role:{
        type:String,
        enum:["User","Admin"],
        required:[true,"Enter Your Role"]
    }
},{timeStamps:true})

//model creation
let usermodel=mongoose.model("users",userschema)

module.exports=usermodel;