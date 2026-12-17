import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import {emailField,textField,issueToken,localRateLimit} from '../middleware/security.js';

const router=express.Router();
router.use(localRateLimit({max:20,windowMs:15*60*1000}));
const publicRoles=['customer','service_provider'];
const validPassword=(p,min)=>typeof p==='string' && p.length>=min && Buffer.byteLength(p)<=72;
const emailQuery=email=>User.findOne({email}).collation({locale:'en',strength:2});

router.post('/signup',async(req,res,next)=>{
  try {
    const {fullName,email,password,role}=req.body||{};
    const name=textField(fullName,100,true), normalized=emailField(email);
    if (!name || !normalized || !validPassword(password,8) || !publicRoles.includes(role)) return res.status(400).json({message:'Provide a valid name, email, password (8–72 bytes) and customer/provider role'});
    if (await emailQuery(normalized)) return res.status(409).json({message:'User already exists'});
    await User.create({fullName:name,email:normalized,password:await bcrypt.hash(password,10),role});
    res.status(201).json({message:'User registered successfully'});
  } catch(error){if(error.code===11000)return res.status(409).json({message:'User already exists'});next(error);}
});
router.post('/login',async(req,res,next)=>{
  try {
    const email=emailField(req.body?.email),password=req.body?.password;
    if (!email || !validPassword(password,1)) return res.status(400).json({message:'Invalid email or password'});
    const user=await emailQuery(email);
    if (!user || !await bcrypt.compare(password,user.password)) return res.status(401).json({message:'Invalid email or password'});
    const token=issueToken(user);
    res.json({message:'Login successful',token,user:{id:user._id,fullName:user.fullName,email:user.email,role:user.role}});
  } catch(error){next(error);}
});
export default router;
