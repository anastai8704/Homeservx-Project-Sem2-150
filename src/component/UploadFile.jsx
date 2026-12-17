import React,{useState} from 'react';
import api from '../api';
function App(){
  const [image,setImage]=useState(null);
  const [allImages,setAllImages]=useState([]);
  const [busy,setBusy]=useState(false);
  const uploadImage=async()=>{
    if(!image||busy)return;
    if(image.size>5*1024*1024){alert('Maximum image size is 5 MB');return;}
    setBusy(true);
    try{const form=new FormData();form.append('file',image);const {data}=await api.post('/upload',form);setAllImages(old=>[{_id:crypto.randomUUID(),imageUrl:data.url},...old]);}
    catch(error){alert(error.response?.data?.message||'Upload failed');}
    finally{setBusy(false);}
  };
  return <div>
    <h2>Upload Image</h2>
    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>setImage(e.target.files?.[0]||null)}/>
    <button onClick={uploadImage} disabled={busy}>Upload</button>
    <h2>All Images</h2>
    {allImages.map(img=><img key={img._id} src={img.imageUrl} alt="uploaded" width="200"/>)}
  </div>;
}
export default App;
