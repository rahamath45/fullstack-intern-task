import Favorite from "../models/Favorite.js"


export const Addfavorite = async (req,res)=>{
    try{
        const exists = await Favorite.findOne({
            userId:req.user.id,
            templatedId:req.params.templatedId
        });
        if(exists){
             return res.status(400).json({ message: "Already in favorites" });
        }
      await Favorite.create({
      userId: req.user.id,
      templateId: req.params.templateId
    });

    return res.status(200).json({ message: "Added to favorites" });
    }
    catch(err){
        console.log(err)
    }
}

export const getAllfavorite = async (req,res)=>{
    try{
         const favorites = await Favorite.find({userId:req.user.id}).populate("templateId");
         res.status(200).json({
            favorites : favorites.map(f => f.templatedId)
         })
    }
    catch(err){
        console.log(err)
    }
}