import dotenv from "dotenv"
import { app } from "./app.js";
import dns from "node:dns/promises";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import connectDB from "./db/index.js"


dotenv.config({
    path:"./.env",
});
connectDB()

.then(()=>{
    app.on("error",(error)=>{
         console.log("Error",error)
         throw error
    })
    app.listen(process.env.PORT||8000,()=>{
        console.log(`server is running at port:${process.env.PORT}`)
    })
})
.catch((err)=>{
    console.log("Mongo db connection failed!!!",err);
})







/*
import express from "express";
const app=express();
;(async()=>{
    try{
       await  mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("error",(error)=>{
            console.log("ERROR:",error);
            throw error
        })
        app.listen(process.env.PORT,()=>{
            console.log(`app is listening on port ${process.env.PORT}`);
        })
    }
    catch(error){
        console.log("ERROR:",error)
        throw error
    }
})()
    */