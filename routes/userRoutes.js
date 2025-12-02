import express from "express";
import { addUser, fetchUserByIdForEdit, fetchUserByParamIdForEdit, fetchUserForDeleteById, fetchUserForDeleteByParamId, getUser, renderAddUserForm, renderDeleteUserForm, renderEditUserForm, updateUser, deleteUser } from "../controllers/userControllers.js";

const router = express.Router();

// View Users Routes
router.get('/', getUser);


// Create User Routes
router.get('/addUser', renderAddUserForm);
router.post('/addUser', addUser);


// Update User Routes
router.get('/editUser', renderEditUserForm);
router.post('/editUser', fetchUserByIdForEdit);
router.get('/editUser/:id', fetchUserByParamIdForEdit);
router.post('/editUserData', updateUser);


// Delete User Routes
router.get('/deleteUser', renderDeleteUserForm);
router.post('/deleteUser', fetchUserForDeleteById);
router.get('/deleteUser/:id', fetchUserForDeleteByParamId);
router.post('/deleteUser', deleteUser);


export default router;
