const http= require('http');
const fs= require('fs');
const path= require('path');
const express= require('express');
const app= express();

app.use(express.json());

app.use("/api",(req,res,next)=>{
    res.send("hello from second API")
});

app.use("/",(req,res,next)=>{
    res.send("hello from first API")
});


app.listen(3000,(req,res)=>{
    console.log('Server is running on port 3000');
})