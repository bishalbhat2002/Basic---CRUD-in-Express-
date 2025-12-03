import express from "express";
import {fileURLToPath} from "url"; 
import path, {dirname} from "path";
import connectDB from "./config/dbConnect.js";
import router from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";

import bcrypt from "bcrypt";
import authRouter from "./routes/authRoutes.js";

const app = express();

// Cookie set Bcrypt, Json Web Token code start
app.use(cookieParser());


// Cookie set Bcrypt, Json Web Token code end 



const filename = fileURLToPath(import.meta.url);
const __dirname = dirname(filename);
app.use(express.static(path.join(__dirname, "public")));

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/', router);
app.use('/auth', authRouter);


const PORT = 3000;
app.listen(PORT, ()=>{
     console.log("Server is running on Port: "+PORT);
     connectDB();
});


