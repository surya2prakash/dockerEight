const {createClient} = require("redis");

require("dotenv").config();

const client = createClient({
    url:process.env.REDIS_URL
});


client.on("connect",()=> console.log("Redis connected."));
client.on("error",(err)=> console.log("Error",err));

module.exports = client ;