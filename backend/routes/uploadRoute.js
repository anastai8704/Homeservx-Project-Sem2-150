import express from 'express';
import multer from 'multer';
import cloudinary from '../config/cloudinary.js';
import {authenticate,localRateLimit} from '../middleware/security.js';
const router=express.Router();
const allowed=new Set(['image/jpeg','image/png','image/webp']);
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:5*1024*1024,files:1,fields:0,parts:2},fileFilter(req,file,cb){if(!allowed.has(file.mimetype)){const error=new Error('Only JPEG, PNG and WebP images are allowed');error.status=415;return cb(error);}cb(null,true);}});
function matchesImage(buffer,type){
  if(type==='image/jpeg')return buffer.length>=3&&buffer[0]===255&&buffer[1]===216&&buffer[2]===255;
  if(type==='image/png')return buffer.length>=8&&buffer.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  return type==='image/webp'&&buffer.length>=12&&buffer.toString('ascii',0,4)==='RIFF'&&buffer.toString('ascii',8,12)==='WEBP';
}
router.post('/',authenticate,localRateLimit({max:15,windowMs:60000}),upload.single('file'),async(req,res,next)=>{
  try{
    if(!req.file)return res.status(400).json({message:'No file uploaded'});
    if(!matchesImage(req.file.buffer,req.file.mimetype))return res.status(415).json({message:'Invalid image content'});
    const result=await new Promise((resolve,reject)=>{
      const stream=cloudinary.uploader.upload_stream({resource_type:'image',folder:'hsxUploads'},(err,data)=>err?reject(err):data?resolve(data):reject(new Error('Empty upload result')));
      stream.on('error',reject);stream.end(req.file.buffer);
    });
    if(typeof result.secure_url!=='string'||!result.secure_url.startsWith('https://'))return res.status(502).json({message:'Invalid upload response'});
    res.json({message:'File uploaded successfully',url:result.secure_url});
  }catch(error){next(error);}
});
export default router;
