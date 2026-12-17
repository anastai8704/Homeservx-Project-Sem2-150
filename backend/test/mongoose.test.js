import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import Service from '../models/Service.js';
import ServiceProvider from '../models/ServiceProvider.js';
import User from '../models/User.js';

test('Mongoose models save, query and update on an isolated test database', async () => {
  const uri = process.env.HSX_TEST_MONGO_URI;
  assert.ok(uri && /^mongodb:\/\/127\.0\.0\.1(?::\d+)?\//.test(uri), 'Set HSX_TEST_MONGO_URI to a local test MongoDB');
  await mongoose.connect(uri, { dbName: 'homeservx_ci_' + process.pid });
  try {
    const service = await Service.create({serviceName:'CI Plumbing',servicePrice:125});
    assert.equal((await Service.findById(service._id)).servicePrice,125);
    const provider = await ServiceProvider.create({email:'provider@example.invalid'});
    const updated = await ServiceProvider.findByIdAndUpdate(provider._id,{requestStatus:'approved'},{new:true});
    assert.equal(updated.requestStatus,'approved');
    await User.create({fullName:'CI User',email:'user@example.invalid',password:'synthetic',role:'customer'});
    assert.equal((await User.findOne({email:'user@example.invalid'})).role,'customer');
  } finally {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  }
});
