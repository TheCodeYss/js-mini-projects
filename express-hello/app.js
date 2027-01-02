import express from "express";
const app = express();

app.get('/',(req,res)=>{
    res.send("hello world guys!!!!");
});

app.get("/hello",(req,res)=>{
    res.json({message: "hello"});
});

app.use(express.static("public"));

app.listen(3000,()=>{
    console.log("server is listening");
});