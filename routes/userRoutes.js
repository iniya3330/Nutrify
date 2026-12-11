const express=require('express');
const router=express.Router()
const ratelimit=require('../middlewares/rateLimiter')
const{login,register}=require('../controllers/userControllers');



router.post("/login",ratelimit,login)
router.post("/register",ratelimit,register)

module.exports=router;