const express=require("express");

const app=express();
app.use("/server",(req,res)=>{
    res.send("Messagage from server");
});

app.use("/Home",(req,res)=>{
    res.send("Home server");
});



app.listen(7777,()=>{
    console.log("Server is successfully listened");
});
