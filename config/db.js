const mongoose = require("mongoose");
require("dotenv").config();

const connect = ()=>{
      mongoose.connect(process.env.DB_URL).then(()=>{console.log("DB connected.")}).catch((err)=>{console.error(err);
        process.exit(1);
      })
}

module.exports = connect ;