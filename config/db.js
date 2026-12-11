const mongoose=require('mongoose');

const connectDB=async ()=>{
    try{
        let data=await mongoose.connect(process.env.MONGO_URL);
        console.log("connected to Database")
    }
    catch(err){
        console.log(err,"Failed to connnect with mongodb")
    }
}
module.exports=connectDB
