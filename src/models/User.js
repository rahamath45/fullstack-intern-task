import { model, Schema } from "mongoose";


const userSchema = new Schema({
      name:{
        type:String
      },
      email:{
        type:String,
        unique:true
      },
      password:{
        type:String
      },
      favorites: [{
            type:Schema.Types.ObjectId,
            ref:"Template"
      }]
},{timestamps:true});

const User = model("User",userSchema);

export default User;