const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const usermodel=require('../Models/userSchema')


const register=(req,res)=>{
      let usercred=req.body;
   try{
           bcrypt.hash(usercred.password,10,async(err,hpass)=>{
            if(!err){
            usercred.password=hpass;
            let data=await usermodel.create(usercred)
            res.status(201).send({"Message":"User created Succesfully"})
    } })
        }

   catch(err){
    console.log(err);
   }   
}

const login=async(req,res)=>{
    let usercred=req.body;
    try{
          let data= await usermodel.findOne({email:usercred.email})
          if(!data){
            res.send({"Message":"User not found"});
          }
          else{
             bcrypt.compare(usercred.password,data.password,(err,success)=>{
            if(success){
                  jwt.sign({id:data._id,role:data.role,email:data.email},process.env.secret_Key,(err,token)=>{
                    if(token){
                        res.send({"Message":"User logedin success",
                            "Token":token
                        })
                    }
                  })
            }
            else{
                res.send({"Message":"Incorrect password"});
            }
         })
            
          }
    }
    catch(err){
          console.log(err);
    }
}


const user=async(req,res)=>{
    try{
        let data=await usermodel.find()
        res.status(200).send(data)
    }
    catch(err){
        res.status(500).send({"Message":"Server failed To Load"})
        console.log(err)
    }
}


module.exports={login,register,user};
