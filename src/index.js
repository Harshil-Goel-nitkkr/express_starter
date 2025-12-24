import express from 'express';
import {port} from './config/serverConfig.js';

const app = express();

app.listen(port,()=>{
    console.log("running on port" + port);
});

app.get("ping",(req,res)=>{
    return res.status(201).json({
        message: "pong"
    });
});