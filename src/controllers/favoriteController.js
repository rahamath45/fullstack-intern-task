import Favorite from "../models/Favorite.js"

export const Addfavorite = async (req, res) => {
  try {
    const { templateId } = req.params;

    const exists = await Favorite.findOne({
      userId: req.user.id,
      templateId: templateId    
    });

    if (exists) {
      return res.status(400).json({ message: "Already in favorites" });
    }

    await Favorite.create({
      userId: req.user.id,
      templateId: templateId      
    });

    return res.status(200).json({ message: "Added to favorites" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server Error" });
  }
};


export const getAllfavorite = async (req,res)=>{
    try{
         const favorites = await Favorite.find({userId:req.user.id}).populate("templateId");
         res.status(200).json({
            favorites : favorites.map(f => f.templateId)
         })
    }
    catch(err){
        console.log(err)
    }
}