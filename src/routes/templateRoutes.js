import { Router } from "express";
import { createTemplate, GetAllTemplate, GetTemplateById } from "../controllers/templateController.js";


const templateRoutes = Router();

templateRoutes.post("/",createTemplate);
templateRoutes.get("/",GetAllTemplate);
templateRoutes.get("/:id",GetTemplateById);

export default templateRoutes;