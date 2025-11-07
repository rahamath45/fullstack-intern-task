import { model, Schema } from "mongoose";

const templateSchema = new Schema({
     name:{
        type:String,
        required:true
     },
     description:{
        type:String
     },
     thumbnail_url:{
        type:String
     },
     category:{
        type:String
     }
},{timestamps:true});

const Template = model("Template",templateSchema);
export default Template;