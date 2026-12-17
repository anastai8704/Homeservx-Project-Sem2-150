import test from 'node:test';
import assert from 'node:assert/strict';
import { Writable } from 'node:stream';
import express from 'express';
import cloudinary from '../config/cloudinary.js';
import uploadRoute from '../routes/uploadRoute.js';

test('Cloudinary v2 upload API preserves streamed file response without external requests', async t => {
  let bytes = '';
  const mock = t.mock.method(cloudinary.uploader,'upload_stream',(options, callback) => {
    assert.equal(options.folder,'hsxUploads');
    return new Writable({write(chunk,encoding,done){bytes += chunk.toString();done();},final(done){callback(null,{secure_url:'https://example.invalid/file'});done();}});
  });
  const app=express();app.use('/upload',uploadRoute);
  const server=app.listen(0,'127.0.0.1');
  try {
    await new Promise((resolve,reject)=>{if(server.listening)resolve();else{server.once('listening',resolve);server.once('error',reject);}});
    const form=new FormData();form.append('file',new Blob(['sample upload']),'sample.txt');
    const res=await fetch('http://127.0.0.1:'+server.address().port+'/upload',{method:'POST',body:form});
    assert.equal(res.status,200);assert.equal((await res.json()).url,'https://example.invalid/file');assert.equal(bytes,'sample upload');assert.equal(mock.mock.callCount(),1);
  } finally {await new Promise(resolve=>server.close(resolve));}
});
