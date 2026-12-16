  import { User } from "../moduls/user.model.js";
  import bcrypt, {hash} from "bcrypt";
  import httpStatus from "http-status";


  const register = async(req, res)=>{
    const {name, username, password} = req.body;

    try{
        const existingUser = await User.findOne({username});
        if(existingUser){
            return res.status(httpStatus.FOUND).json({message:"User already exists!"});
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const newUser = new User({
            name : name,
            username: username,
            password: hashedPassword
        });
        await newUser.save();
        res.status(httpStatus.CREATED).json({message:"USer registered"});

    }catch(e){
        res.json({message:`Somthing went rong ${e}`});
    }
  }

  const login = async(req, res)=>{
    const {usernaem, password}=req.boady;
    if(!usernaem || !password){
        return res.status(400).json({message:"Please provide"});
    }
    try{
        const user = await User.find({username});
        if(!user){
            return res.status(httpStatus.NOT_FOUND).json({meassage:"User not exist"});
        }
        if(bcrypt.compare(password, user.password)){
            let token = crypto.randomBytes(10).toString("hex");
            user.token = token;
            await user.save();
            return res.status(httpStatus.OK).json({token:token});
        }
    }catch(e){
        return res.status(500).json({message:`Somthing went rong ${e}`});
    }
  }
  export {login, register};