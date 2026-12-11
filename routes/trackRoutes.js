const express=require('express');
const router=express.Router()

const{addfoodtrack,mytrack,mytrackdate}=require('../controllers/trackControllers.js');
const { middleware } = require('../middlewares/Authmiddleware.js');

router.post('/addfoodtrack',middleware,addfoodtrack)
router.get('/mytrack/:id',middleware,mytrack)
router.get('/mytrack/:id/:date',middleware,mytrackdate)

module.exports=router;