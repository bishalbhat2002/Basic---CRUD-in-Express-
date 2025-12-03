import express from "express";
import { decryptPassword, encryptPassword, getCookie, getJsonToken, setCookie, setJsonToken } from "../controllers/authControllers.js";
const authRouter = express.Router();


authRouter.get('/setCookie',setCookie);
authRouter.get('/getCookie', getCookie);

authRouter.get('/encryptPassword', encryptPassword);
authRouter.get('/decryptPassword', decryptPassword);

authRouter.get('/setToken', setJsonToken);
authRouter.get('/getToken', getJsonToken);


export default authRouter;