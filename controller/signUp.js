const User = require("../model/userModel");


exports.sign = async(req,res) =>{
        try{
            const {name,password,confirmpassword} = req.body;

            if(!name || !password || !confirmpassword){
                 return res.status(400).json({
                     success:false,
                     message:"All fields required."
                 });
            };

            if(password !== confirmpassword){
                  return res.status(400).json({
                      success:false,
                      message:"Password Not Match."
                  });
            };


            const newUser = await User.create({
                 name:name,
                 password:password
            });

            return res.status(201).json({
                 success:true,
                 message:"User Created."
            });


        }catch(err){
              console.error(err);
              return res.status(500).json({
                 success:false,
                 message:"Internal Server Error."
              })
        }
}