const express = require("express");

const app = express();

require("dotenv").config();

const client = require("./config/redisClient");

const db = require("./config/db");

const ratelimit = require("express-rate-limit");

const {sign} = require("./controller/signUp");

const {login} = require("./controller/login");



const limiter = ratelimit({
       windowMs:2*60*1000,
       max:5,
       message:"To many requests , Try again later",
       standardHeaders:true
});

app.use(limiter);

// middleware 

app.use(express.json());

app.use(limiter);

// db
db();


const PORT = process.env.PORT || 9000 
async function startServer(params) {
       await client.connect();
    app.listen(PORT,()=>{
      console.log(`App is listen at ${PORT}`)
});
}

startServer();


app.get("/",(req,res)=>{
      res.send(`<div>It's Working.</div>`)
});

app.post("/sign",sign);
app.post("/login",login);


