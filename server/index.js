
const express=require('express');const cors=require('cors');const fs=require('fs');const path=require('path');require('dotenv').config();
const app=express();app.use(cors());app.use(express.json({limit:'1mb'}));
app.post('/api/contact',async(req,res)=>{const {name,email,phone,interest,message}=req.body||{};if(!name||!email)return res.status(400).json({error:'Name and email are required.'});const entry={name,email,phone,interest,message,receivedAt:new Date().toISOString()};const file=path.join(__dirname,'enquiries.json');fs.appendFileSync(file,JSON.stringify(entry)+'\n');res.json({ok:true,message:'Enquiry received'});});
app.get('/api/health',(_,res)=>res.json({ok:true,service:'NOVA API'}));
const dist=path.join(__dirname,'../dist');if(fs.existsSync(dist)){app.use(express.static(dist));app.get('*',(req,res)=>res.sendFile(path.join(dist,'index.html')));}
const port=process.env.PORT||4000;app.listen(port,()=>console.log(`NOVA server listening on ${port}`));
