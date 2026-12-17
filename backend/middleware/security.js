import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';

const issuer = 'homeservx';
const audience = 'homeservx-api';
export const roles = ['customer','service_provider','admin','worker'];

export function jwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (typeof secret !== 'string' || Buffer.byteLength(secret) < 32 || /^([\s\S])\1+$/.test(secret) || /^(change|replace|your|example|placeholder)/i.test(secret)) {
    throw new Error('Configure a new random JWT_SECRET (at least 32 bytes)');
  }
  return secret;
}
export function issueToken(user) {
  return jwt.sign({ id: String(user._id), role: user.role }, jwtSecret(), {
    algorithm: 'HS256', issuer, audience, expiresIn: '1d'
  });
}
export async function authenticate(req,res,next) {
  const match = /^Bearer ([^\s]+)$/i.exec(req.get('authorization') || '');
  if (!match || match[1].length > 4096) return res.status(401).json({message:'Authentication required'});
  let payload;
  try { payload = jwt.verify(match[1], jwtSecret(), {algorithms:['HS256'],issuer,audience}); }
  catch { return res.status(401).json({message:'Invalid or expired session'}); }
  if (!payload || typeof payload.id !== 'string' || !mongoose.isObjectIdOrHexString(payload.id)) return res.status(401).json({message:'Invalid session'});
  try {
    const user = await User.findById(payload.id).select('_id email role');
    if (!user || !roles.includes(user.role)) return res.status(401).json({message:'Account unavailable'});
    req.user = {id:String(user._id),email:user.email,role:user.role};
    next();
  } catch (error) { next(error); }
}
export const allowRoles = (...allowed) => (req,res,next) => {
  if (!req.user) return res.status(401).json({message:'Authentication required'});
  if (!allowed.includes(req.user.role)) return res.status(403).json({message:'Forbidden'});
  next();
};
export function localRateLimit({max,windowMs}) {
  const entries = new Map();
  return (req,res,next) => {
    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    let record = entries.get(key);
    if (!record || record.until <= now) {
      if (entries.size >= 10000) {
        for (const [k,v] of entries) if (v.until <= now) entries.delete(k);
        if (entries.size >= 10000 && !entries.has(key)) return res.status(429).json({message:'Too many requests'});
      }
      record = {count:0,until:now+windowMs}; entries.set(key,record);
    }
    if (++record.count > max) {
      res.set('Retry-After',String(Math.ceil((record.until-now)/1000)));
      return res.status(429).json({message:'Too many requests. Try again later.'});
    }
    next();
  };
}
export function textField(value,max,required=false) {
  if (value === undefined || value === null) return required ? null : '';
  if (typeof value !== 'string') return null;
  const out=value.trim();
  return out.length > max || (required && !out) ? null : out;
}
export function emailField(value) {
  const s=textField(value,254,true);
  return s && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s.toLowerCase() : null;
}
export function moneyField(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || !/^\d+(?:\.\d{1,2})?$/.test(value))) return null;
  const n=Number(value),minor=Math.round(n*100);
  return Number.isFinite(n) && n>0 && n<=1000000 && Math.abs(n*100-minor)<0.000001 ? minor : null;
}
