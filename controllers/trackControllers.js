const trackmodel=require('../Models/trackSchema')

const addfoodtrack=async(req,res)=>{
    let userfood=req.body;
    try{
        let data= await trackmodel.create(userfood);
        res.status(201).send({"Message":"Food Item Added To The Track"})

    }
    catch(err){
        res.status(500).send({"message":"Server Failed To Load"})
    }
}

const mytrack=async(req,res)=>{
    let mytrackid=req.params.id;
    try{
        let data=await trackmodel.find({userid:mytrack})
        if(!data){
            res.send({"Mesaage":"Not Found"})
        } 
        else{
            res.send(data)
        }
    }
    catch(err){
        res.status(500).send({"message":"Server Failed To Load"})
        console.log(err);
    }
    
}

const mytrackdate=async(req,res)=>{
    let id=req.params.id;
    let date=new Date(req.params.date)
    let stringDate=date.getDate()+"/"+(date.getMonth()+1)+"/"+date.getFullYear()
   
    try{
        let data=await trackmodel.find({userid:id,date:stringDate}).populate('userid').populate('foodid')
    res.send(data)
    }
     catch(err){
        res.status(500).send({"message":"Server Failed To Load"})
        console.log(err);
    }
}

module.exports={addfoodtrack,mytrack,mytrackdate}

