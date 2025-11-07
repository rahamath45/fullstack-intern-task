import { Router } from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { Addfavorite, getAllfavorite } from "../controllers/favoriteController.js";


const favoriteRoutes = Router();

favoriteRoutes.post("/:templateId",protect,Addfavorite);
favoriteRoutes.get("/",protect,getAllfavorite);

export default favoriteRoutes;