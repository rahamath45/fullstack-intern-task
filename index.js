import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import connectDB from "./src/config/db.js";
import errorhandler from "./src/middlewares/errorhandler.js";
import authRoutes from "./src/routes/authRoutes.js";
import templateRoutes from "./src/routes/templateRoutes.js";
import favoriteRoutes from "./src/routes/favoriteRoutes.js";
dotenv.config()
const app = express();

app.use(cors())
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/templates",templateRoutes);
app.use("/api/favorites",favoriteRoutes)

app.use(errorhandler)

  const PORT= process.env.PORT;

  app.listen(PORT,()=>{
     console.log(`server is running on port ${PORT}`)
     connectDB();
  })