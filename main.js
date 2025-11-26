require('dotenv').config()
const express = require('express')

const app = express()
const port = 4000

app.get('/',(req,res)=>{
    res.send("Hello World!");
})

app.get('/about',(req,res)=>{
    res.send("Ritam Datta");
})

app.get('/login',(req,res)=>{
    res.send("<h1>Login to my page!</h1>");
})

app.listen(process.env.PORT, ()=>{
    console.log(`Listening to port ${process.env.PORT}`);
})