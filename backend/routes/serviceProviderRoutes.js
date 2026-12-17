import express from 'express';
import {createProfile,getAllRequests,updateStatus} from '../controllers/serviceProviderController.js';
import {authenticate,allowRoles} from '../middleware/security.js';
const router=express.Router();
router.use(authenticate);
router.post('/create',allowRoles('service_provider'),createProfile);
router.get('/all',allowRoles('admin'),getAllRequests);
router.put('/status/:id',allowRoles('admin'),updateStatus);
export default router;
