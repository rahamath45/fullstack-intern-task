import Template from "../models/Template.js";



export const createTemplate = async (req,res)=>{
    try{
         const {name,description,thumbnail_url,category} = req.body;
           if(!name || !description || !thumbnail_url || !category){
             return res.status(400).json({
                 message:"All fields are required"
             })
           }
           const template = await Template.create({
             name,description,thumbnail_url,category
           });
           res.status(201).json({
             message:"Templated created successfully",
             template
           })
    }
    catch(err){
        console.log(err)
    }
}

export const GetAllTemplate = async (req,res)=>{
    try{
         const templates = await Template.find();
         res.status(200).json({
              templates
         })
    }
    catch(err){
        console.log(err)
    }

}

export const GetTemplateById = async(req,res)=>{
    try{
         const template = await Template.findById(req.params.id);
         if(!template){
            return res.status(404).json({
                message:"Template not found"
            })
         }
         res.status(200).json({template})
    }
    catch(err){
        console.log(err)
    }
}