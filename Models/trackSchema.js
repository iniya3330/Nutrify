const mongoose=require('mongoose');
let trackschema=mongoose.Schema({
    userid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:[true, "UserId Is Required"]
    },
    foodid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"foods",
        required:[true, "FoodId Is Required"]
    },
    date:{
        type:String,
        default:new Date().toLocaleDateString()
    },
    quantity:{
        type:Number,
        required:[true, "Quantity Is Required"],
        min:[0,"Quantity Cannot Be Negative"]
    }

},{timestamps:true})
let trackmodel=mongoose.model("tracks",trackschema)
module.exports = trackmodel;
