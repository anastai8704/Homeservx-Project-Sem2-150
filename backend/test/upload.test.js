import test from 'node:test';
import assert from 'node:assert/strict';
import {Writable} from 'node:stream';
import {start,account,request} from './helpers/security.js';
const {default:cloudinary}=await import('../config/cloudinary.js');
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j2xQAAAAASUVORK5CYII=','base64');
const form=(bytes,type='image/png')=>{const f=new FormData();f.append('file',new Blob([bytes],{type}),'sample.png');return f;};
test('Authenticated upload accepts image streams and rejects invalid types, content and size',async t=>{
 const ctx=await start();
 try{
  const a=await account('customer','upload');
  let received=Buffer.alloc(0);
  const mock=t.mock.method(cloudinary.uploader,'upload_stream',(options,callback)=>{
   assert.equal(options.folder,'hsxUploads');assert.equal(options.resource_type,'image');
   return new Writable({write(chunk,encoding,done){received=Buffer.concat([received,chunk]);done();},final(done){callback(null,{secure_url:'https://example.invalid/file'});done();}});
  });
  const path='/api/upload';
  assert.equal((await request(ctx.base,path,{method:'POST',form:form(png)})).status,401);
  assert.equal((await request(ctx.base,path,{token:a.token,method:'POST',form:form(Buffer.from('not an image'))})).status,415);
  assert.equal((await request(ctx.base,path,{token:a.token,method:'POST',form:form(Buffer.from('svg'),'image/svg+xml')})).status,415);
  assert.equal((await request(ctx.base,path,{token:a.token,method:'POST',form:form(Buffer.alloc(5*1024*1024+1))})).status,413);
  assert.equal(mock.mock.callCount(),0);
  const res=await request(ctx.base,path,{token:a.token,method:'POST',form:form(png)});assert.equal(res.status,200);assert.equal((await res.json()).url,'https://example.invalid/file');assert.deepEqual(received,png);assert.equal(mock.mock.callCount(),1);
 }finally{await ctx.close();}
});
