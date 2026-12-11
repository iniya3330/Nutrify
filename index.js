// const express=require('express')
// const mongoose=require('mongoose')
// const bcrypt=require('bcrypt')
// const jwt=require('jsonwebtoken')
// const usermodel=require('./Schemas/userSchema')
// const foodmodel=require('./Schemas/foodSchema')
// const trackmodel=require('./Schemas/trackSchema')
// require('dotenv').config() 
// const helmet=require('helmet')
// const range=require('express-rate-limit')
// const cors=require('cors')
 
// //create a server
// const app=express();
// //whenever u need to get input from client use the below
// app.use(express.json())
// app.use(helmet())
// app.use(cors())
// const ratelimit=range.rateLimit({
//     windowMs:5*60*1000,
//     limit:5,
//     message:"Please Try After 5 minutes"

// })
// app.use("/login",ratelimit)
// app.use("/register",ratelimit)
// // app.use(middleware)--->when u need kkeep private for all the routes if not put manuallyy middleware

// //Middleware
// function middleware(req,res,next){
//     let auth=req.headers.authorization;
//     if(!auth){
//         res.status(401).send({"Mesaage":"Unauthorized"})
//     }
//     else{
//         let token=auth.split(" ")[1];
//         if(!token){
//              res.status(401).send({"Mesaage":"Unauthorized"})
//         }
//         else{
//             jwt.verify(token,process.env.secret_Key,(err,success)=>{
//                 if(success){
//                     req.user=success;
//                     console.log(success)
//                     next()
//                 }
//                 else{
//                     res.status(401).send({"Mesaage":"Invalid Token"})
//                 } 
//         })
//     }

//     }}

// //Middleware for Admin  
// function AuthMiddleware(req,res,next){
//     if(req.user.role!=="Admin"){
//         res.status(401).send("Only Admins Are Allowed")
//     }
//     else{
//         next()
//     }
// } 

// //Register Endpoint
// app.post('/register',(req,res)=>{
//       let usercred=req.body;
//    try{
//            bcrypt.hash(usercred.password,10,async(err,hpass)=>{
//             if(!err){
//             usercred.password=hpass;
//             let data=await usermodel.create(usercred)
//             res.status(201).send({"Message":"User created Succesfully"})
//     } })
//         }

//    catch(err){
//     console.log(err);
//    }   
// })

// //Login Endpoint
// app.post("/login",async(req,res)=>{
//     let usercred=req.body;
//     try{
//           let data= await usermodel.findOne({email:usercred.email})
//           if(!data){
//             res.send({"Message":"User not found"});
//           }
//           else{
//              bcrypt.compare(usercred.password,data.password,(err,success)=>{
//             if(success){
//                   jwt.sign({id:data._id,role:data.role,email:data.email},process.env.secret_Key,(err,token)=>{
//                     if(token){
//                         res.send({"Message":"User logedin success",
//                             "Token":token
//                         })
//                     }
//                   })
//             }
//             else{
//                 res.send({"Message":"Incorrect password"});
//             }
//          })
            
//           }
//     }
//     catch(err){
//           console.log(err);
//     }
// })

// //foods endpoint
// app.get("/foods",middleware,async(req,res)=>{
//     try{
//         let data=await foodmodel.find()
//         res.send(data)
//     }
//     catch(err){
//         console.log(err);
//     }
// })
// app.get("/foods/:name",async(req,res)=>{
//     let userfood=req.params.name
//     try{
//         let data= await foodmodel.find({name:{$regex:userfood,$options:'i'}})
//         if(!data){
//             res.status(404).send({"Message":"Food Item Not Found"})
//         }
//         else{
//              res.status(200).send(data)
//         }
//     }
// //this catch error is common for all end point 
//     catch(err){
//         res.status(500).send({"message":"Server Failed To Load"})
//     }
// })

// //track Endpoint--user adding food data into track
// app.post("/addfoodtrack",middleware,async(req,res)=>{
//     let userfood=req.body;
//     try{
//         let data= await trackmodel.create(userfood);
//         res.status(201).send({"Message":"Food Item Added To The Track"})

//     }
//     catch(err){
//         res.status(500).send({"message":"Server Failed To Load"})
//     }
// })

// //tracking my food i  have eaten
// app.get("/mytrack/:id",middleware,async(req,res)=>{
//     let mytrack=req.params.id;
//     try{
//         let data=await trackmodel.find({userid:mytrack})
//         if(!data){
//             res.send({"Mesaage":"Not Found"})
//         } 
//         else{
//             res.send(data)
//         }
//     }
//     catch(err){
//         res.status(500).send({"message":"Server Failed To Load"})
//         console.log(err);
//     }
    
// })

// //geting track data on a specific date 
// app.get("/mytrack/:id/:date",middleware,async(req,res)=>{
//     let id=req.params.id;
//     let date=new Date(req.params.date)
//     let stringDate=date.getDate()+"/"+(date.getMonth()+1)+"/"+date.getFullYear()
   
//     try{
//         let data=await trackmodel.find({userid:id,date:stringDate}).populate('userid').populate('foodid')
//     res.send(data)
//     }
//      catch(err){
//         res.status(500).send({"message":"Server Failed To Load"})
//         console.log(err);
//     }
// })

// //users endpoint 
// app.get("/user",middleware,AuthMiddleware,async(req,res)=>{
//     try{
//         let data=await usermodel.find()
//         res.status(200).send(data)
//     }
//     catch(err){
//         res.status(500).send({"Message":"Server failed To Load"})
//         console.log(err)
//     }
// })

// //Adding new dishes
// app.post("/addnewfood",middleware,AuthMiddleware,async(req,res)=>{
//     let addfood=req.body;
//     try{
//         let data=await foodmodel.create(addfood)
//         if(!data){
//             res.status(404).send({"Message":"Food Not Added"})
//         } 
//         else{
//             res.send({"Mesaage":"New Food Added Successfully"})
//         }
//     }
//     catch(err){
//         res.status(500).send({"Message":"Server failed To Load"})
//         console.log(err)
//     }
// })   

// //connecting to the database
// mongoose.connect(process.env.MONGO_URL)
//     .then(()=>{console.log("Connected to the DB")})
//     .catch((err)=>{console.log(err)})   

// //Assigning a port
//  app.listen(process.env.port,()=>{
//     console.log("server is running on port 3000")
//  })

