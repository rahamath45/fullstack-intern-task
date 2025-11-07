import { model, Schema } from "mongoose";


const favoriteSchema = new Schema({
    userId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    templatedId:{
        type:Schema.Types.ObjectId,
        ref:"Template",
        required:true
    }
},{timestamps:true});

const Favorite = model("Favorite",favoriteSchema);

export default Favorite;