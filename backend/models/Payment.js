import mongoose from 'mongoose';
const paymentSchema=new mongoose.Schema({
  orderId:String,
  userId:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
  transactionId:String,
  amount:Number,
  amountMinor:Number,
  currency:String,
  status:String
},{timestamps:true});
// Old academic payment records may have no orderId; preserve them.
paymentSchema.index({orderId:1},{unique:true,partialFilterExpression:{orderId:{$type:'string'}}});
paymentSchema.index({transactionId:1},{unique:true,partialFilterExpression:{orderId:{$type:'string'},transactionId:{$type:'string'}}});
export default mongoose.model('Payment',paymentSchema);
