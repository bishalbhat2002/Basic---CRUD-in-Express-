import express from "express";
import {fileURLToPath} from "url"; 
import path, {dirname} from "path";
import connectDB from "./config/dbConnect.js";
import router from "./routes/userRoutes.js";

const app = express();

const filename = fileURLToPath(import.meta.url);
const __dirname = dirname(filename);
app.use(express.static(path.join(__dirname, "public")));

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/', router);


const PORT = 3000;
app.listen(PORT, ()=>{
     console.log("Server is running on Port: "+PORT);
     connectDB();
});

