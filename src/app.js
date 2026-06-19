const express = require("express");
const app = express(); // instance of express.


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