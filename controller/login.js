const User = require("../model/userModel");

const client = require("./../config/redisClient");


exports.login = async(req,res) =>{
       try{

             const {name,password} = req.body ;

             const redisKey = `user:${name}` ;

             if(!name || !password){
                  return res.status(400).json({
                      success:false,
                      message:"All Fields required ."
                  });
             };

              const result = await User.findOne({name:name,password:password});

              console.log(result);

             const response =  await client.set(redisKey,JSON.stringify(result),{
                 EX:6000
              });

              console.log(response);

              if(!result){
                  return res.status(404).json({
                     success:false,
                     message:"User Not found,OR ,User not have account ."
                  });
              };

              const getresult = await client.get(redisKey) ;

              return res.status(200).json({
                  success:false,
                  message:"User login.",
                  data: JSON.parse(getresult)
              });

       }catch(err){
           console.error(err);
           return res.status(500).json({
                success:false,
                message:"Internal Server Error."
           })
       }
}