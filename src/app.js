const express=require("express");

const app=express();

app.use("/user",(req,res)=>{
    res.send("HAAAAAAAAAA");
})
//this will only handle GET call to /user
app.get("/user",(req,res)=>{
    res.send({firstName:"Ankit", lastName:"Raj"});


});

app.post("/user",(req,res)=>{
    console.log("save data to database");
    res.send("Hello post");
});

app.delete("/user",(req,res)=>{
    console.log("save data to database");
    res.send("delete user");
});






// this will match all the http method API calls to /test
app.use("/Ankit",(req,res)=>{
    res.send("Hello Ankit");

});
// app.use("/Ankit2",(req,res)=>{
//     res.send("Hello Ankit2");

// });

// app.use("/Ankit1",(req,res)=>{
//     res.send("Hello Ankit1");

// });



app.use("/server",(req,res)=>{
    res.send("Messagage from server");
});

app.use("/Home",(req,res)=>{
    res.send("Home server");
}); 


// remark- > always put this / at last
// app.use("/",(req,res)=>{
//     res.send("Hello world");

// });



app.listen(7777,()=>{
    console.log("Server is successfully listened");
});
