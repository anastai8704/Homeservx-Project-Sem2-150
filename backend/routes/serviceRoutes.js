import express from 'express';
import Service from '../models/Service.js';
import ServiceProvider from '../models/ServiceProvider.js';
import {authenticate,allowRoles,textField,moneyField} from '../middleware/security.js';
const router=express.Router();
router.get('/all',async(req,res,next)=>{
  try{res.json(await Service.find().select('-providerId').sort({createdAt:-1}));}catch(error){next(error);}
});
router.post('/add',authenticate,allowRoles('service_provider'),async(req,res,next)=>{
  try {
    const approved=await ServiceProvider.findOne({email:req.user.email,requestStatus:{$in:['accepted','approved']}}).collation({locale:'en',strength:2});
    if(!approved)return res.status(403).json({message:'An approved provider profile is required'});
    const name=textField(req.body?.serviceName,150,true),price=moneyField(req.body?.servicePrice);
    const description=textField(req.body?.description,2000),category=textField(req.body?.category,100),duration=textField(req.body?.duration,100);
    if(!name||price===null||[description,category,duration].includes(null))return res.status(400).json({message:'Invalid service details'});
    const service=await Service.create({serviceName:name,servicePrice:price/100,description,category,duration,providerId:req.user.id});
    res.status(201).json({message:'Service added successfully',service});
  }catch(error){next(error);}
});
export default router;
