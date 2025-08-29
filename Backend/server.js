import express from "express";
import dotenv from 'dotenv'
import connectDb from "./config/db.js";
import classRoutes from "./routes/classRoutes.js";


dotenv.config()

const app = express();

connectDb()

const PORT = process.env.PORT || 4000;

app.use('/api/whiteboard',classRoutes)

app.listen(PORT, () => console.log("Server Started"));