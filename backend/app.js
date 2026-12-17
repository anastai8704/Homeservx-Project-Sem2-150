import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import authRoutes from './routes/auth.js';
import serviceProviderRoutes from './routes/serviceProviderRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import uploadRoute from './routes/uploadRoute.js';
import paymentRoutes from './routes/paymentRoutes.js';
import {jwtSecret} from './middleware/security.js';

export function createApp(){
  jwtSecret();
  const configured=process.env.CORS_ORIGINS;
  if(process.env.NODE_ENV==='production'&&!configured)throw new Error('CORS_ORIGINS required in production');
  const origins=new Set((configured||'http://localhost:3000,http://127.0.0.1:3000').split(',').map(x=>x.trim()).filter(Boolean));
  for(const origin of origins){const parsed=new URL(origin);if(!['http:','https:'].includes(parsed.protocol)||parsed.origin!==origin)throw new Error('CORS_ORIGINS must contain exact origins');if(process.env.NODE_ENV==='production'&&parsed.protocol!=='https:')throw new Error('Production origins require HTTPS');}
  const app=express();app.disable('x-powered-by');
  app.use((req,res,next)=>{res.set({'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Cache-Control':'no-store'});const origin=req.get('origin');if(origin&&!origins.has(origin))return res.status(403).json({message:'Origin not allowed'});next();});
  app.use(cors({origin:(origin,cb)=>cb(null,!!origin&&origins.has(origin)),methods:['GET','POST','PUT','OPTIONS'],allowedHeaders:['Content-Type','Authorization']}));
  app.use(express.json({limit:'64kb'}));
  app.use('/api/auth',authRoutes);
  app.use('/api/serviceprovider',serviceProviderRoutes);
  app.use('/api/service',serviceRoutes);
  app.use('/api/upload',uploadRoute);
  app.use('/api/payment',paymentRoutes);
  app.use((req,res)=>res.status(404).json({message:'Not found'}));
  app.use((err,req,res,next)=>{
    if(res.headersSent)return next(err);
    if(err instanceof multer.MulterError)return res.status(err.code==='LIMIT_FILE_SIZE'?413:400).json({message:'Upload limit exceeded or invalid upload'});
    if(err.status===415)return res.status(415).json({message:err.message});
    if(err.type==='entity.too.large')return res.status(413).json({message:'Request too large'});
    if(err.type==='entity.parse.failed')return res.status(400).json({message:'Invalid JSON'});
    if(err.name==='ValidationError'||err.name==='CastError')return res.status(400).json({message:'Invalid request data'});
    console.error('Request failed:',err.name||'Error');
    res.status(500).json({message:'Server error'});
  });
  return app;
}
