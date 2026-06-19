const express = require("express");
const app = express(); // instance of express.



app.use("/test",(req,res)=>{
    res.send("hello world");
})

app.listen(3000,()=>{ // -> [(port_number),(callback function)]
    console.log("Server is listening on port 3000");
})