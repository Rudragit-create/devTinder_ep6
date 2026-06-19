const express = require("express");
const app = express(); // instance of express.


app.get("/data/:userId",(req,res)=>{
    console.log(req.params);
    res.send({firstName:"Rudra",lastName:"Pratap singh"}); 
})

app.post("/data",(req,res)=>{
    console.log("Post call to /data");
    res.send("Post call to /data");
})

app.patch("/data",(req,res)=>{
    console.log("This is patch call to /data");
    res.send("This is patch call to /data");
})

app.delete("/data",(req,res)=>{
    console.log("This is delete call to /data");
    res.send("This is delete call to /data");
})

app.use("/data",(req,res)=>{
    console.log("Inside the use");
    res.send("This is use /data");
})

app.use("/test",(req,res)=>{
    res.send("This is test page ");
});

app.use("/hello",(req,res)=>{
    res.send("This is hello page");
})

app.use("/",(req,res)=>{
    res.send("This is default");
})

app.listen(3000,()=>{ // -> [(port_number),(callback function)]
    console.log("Server is listening on port 3000");
}); 