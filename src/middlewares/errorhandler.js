
const errorhandler = (err,req,res,next) =>{
         console.log(err.stack);
         res.status(500).json({
                status:"error",
                message:"internal server error" || err.message
         })
         next();
}

export default errorhandler;