const express=require('express');
const router=express.Router()

const{food,searchfood,addfood}=require('../controllers/foodControllers')

const{middleware,adminmiddleware}=require('../middlewares/Authmiddleware')

router.get('/foods',middleware,food)
router.get('/foods/:name',middleware,searchfood)
router.post('addfoodtrack',middleware,adminmiddleware,addfood)

module.exports=router;