import express from 'express';
import {createOrder,verifyPayment} from '../controllers/paymentController.js';
import {authenticate,allowRoles,localRateLimit} from '../middleware/security.js';
const router=express.Router();
router.use(authenticate,allowRoles('customer'),localRateLimit({max:30,windowMs:60000}));
router.post('/create-order',createOrder);
router.post('/verify',verifyPayment);
export default router;
