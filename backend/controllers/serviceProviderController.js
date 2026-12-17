import mongoose from 'mongoose';
import ServiceProvider from '../models/ServiceProvider.js';
import {emailField,textField} from '../middleware/security.js';
const fields={phone:32,experience:80,description:2000,address:500,city:100,state:100,pincode:20,workingDays:100,workingHours:100};
export const createProfile=async(req,res,next)=>{
  try {
    const email=emailField(req.user.email);
    if (!email || (req.body?.email!==undefined && emailField(req.body.email)!==email)) return res.status(400).json({message:'Profile email must match your account'});
    const profile={email,ownerId:req.user.id,requestStatus:'pending'};
    for(const [key,max] of Object.entries(fields)){const value=textField(req.body?.[key],max);if(value===null)return res.status(400).json({message:'Invalid '+key});profile[key]=value;}
    if(await ServiceProvider.findOne({$or:[{ownerId:req.user.id},{email}]}).collation({locale:'en',strength:2}))return res.status(409).json({message:'Profile already exists'});
    res.status(201).json(await ServiceProvider.create(profile));
  }catch(error){if(error.code===11000)return res.status(409).json({message:'Profile already exists'});next(error);}
};
export const getAllRequests=async(req,res,next)=>{
  try {res.json(await ServiceProvider.find().sort({createdAt:-1}));}catch(error){next(error);}
};
export const updateStatus=async(req,res,next)=>{
  try {
    const status=req.body?.status;
    if(!mongoose.isObjectIdOrHexString(req.params.id)||!['accepted','rejected'].includes(status))return res.status(400).json({message:'Invalid request status or ID'});
    const updated=await ServiceProvider.findOneAndUpdate({_id:req.params.id,requestStatus:'pending'},{$set:{requestStatus:status}},{new:true,runValidators:true});
    if(!updated)return res.status(409).json({message:'Request not found or already processed'});
    res.json(updated);
  }catch(error){next(error);}
};
