const foodmodel=require('../Models/foodSchema')

const food=async(req,res)=>{
    try{
        let data=await foodmodel.find()
        res.send(data)
    }
    catch(err){
        console.log(err);
    }
}

const searchfood=async(req,res)=>{
    let userfood=req.params.name
    try{
        let data= await foodmodel.find({name:{$regex:userfood,$options:'i'}})
        if(!data){
            res.status(404).send({"Message":"Food Item Not Found"})
        }
        else{
             res.status(200).send(data)
        }
    }
//this catch error is common for all end point 
    catch(err){
        res.status(500).send({"message":"Server Failed To Load"})
    }
}

const addfood=async(req,res)=>{
    let addfood=req.body;
    try{
        let data=await foodmodel.create(addfood)
        if(!data){
            res.status(404).send({"Message":"Food Not Added"})
        } 
        else{
            res.send({"Mesaage":"New Food Added Successfully"})
        }
    }
    catch(err){
        res.status(500).send({"Message":"Server failed To Load"})
        console.log(err)
    }
}

module.exports={food,searchfood,addfood}