import UserModel from "../models/user.model.js";

// Controller to Display all Users
export const getUser = async(req, res)=>{
     try{
          const users = await UserModel.find();
          return res.render('home', {users});
     }catch(e){
          return console.log("Error while fetching the users: "+e.message);
     }
}


// Controller to render Add User form to enter New User Details to Add new user
export const renderAddUserForm = (req, res)=>{
     return res.render("addUser");
}


// Controller to add New User to the database
export const addUser = async (req, res)=>{
     const {name, email, photo} = req.body;
     if(name && email && photo){
          try{
               const addedUser = await UserModel.create({name, email, photo});
               console.log("User Added Successfully");
               return res.redirect('/');
          }catch(e){
               return res.send("Error While adding user: "+e.message);
          }
     }
     return res.send("all fields are needed");
}


// Controller to display a from to get ID of user to edit its information
export const renderEditUserForm =  (req, res)=>{
     return res.render('editUser', {user:null}); 
}


// Controller to fetch id thorugh post method and show the information of user whom information is to be edited.
export const fetchUserByIdForEdit = async (req, res)=>{
     try{
          const {id} = req.body;
          const user = await UserModel.findById(id);
          return res.render('editUser', {user});
     }catch(e){
          return res.send("Error While Fetching user Data: "+e.message);          
     }
}


// Controller to fetch id thorugh Params and show the infomration of user whom infomraiton is to be edited.
export const fetchUserByParamIdForEdit = async (req, res)=>{
     try{
          const {id} = req.params;
          const user = await UserModel.findById(id);
          return res.render('editUser', {user});
     }catch(e){
          return res.send("Error While Fetching user Data: "+e.message);          
     }
}


// Controller to update the details of the user.
export const updateUser = async (req, res)=>{
     const {id, name, email, photo} = req.body;
     if(name && email && photo){
          try{
               const updatedUser = await UserModel.findByIdAndUpdate(id, {name, email, photo}, {new: true});
               console.log("User Updated Successfully");
               return res.redirect('/');
          }catch(e){
               return res.send("Error While Updating user: "+e.message);
          }
     }
     return res.send("all fields are needed");
}


// Controller to render a form to get User Id for deletion
export const renderDeleteUserForm = (req, res)=>{
     return res.render('deleteUser', {user:null}); 
}


// Controller to fetch all the details of the user to be deleted -> through Post method
export const fetchUserForDeleteById = async (req, res)=>{
     try{
          const {id} = req.body;
          if(!id) throw "Id is required.";
          const user = await UserModel.findById(id);
          return res.render('deleteUser', {user});
     }catch(e){
          return res.send("Error While finding the user: "+e.message);
     }
}


// Controller to fetch all the details of the user to be deleted -> thorugh params method
export const fetchUserForDeleteByParamId = async (req, res)=>{
     try{
          const {id} = req.params;
          if(!id) throw "Id is required.";
          const user = await UserModel.findById(id);
          return res.render('deleteUser', {user});
     }catch(e){
          return res.send("Error While finding the user: "+e.message);
     }
}


// Controller to delete the user from the database
export const deleteUser = async (req, res)=>{
     const {id} = req.body;
     if(id){
          try{
               await UserModel.findByIdAndDelete(id);
               console.log("User Deleted Successfully");
               return res.redirect('/');
          }catch(e){
               return res.send("Error While Deleting user: "+e.message);
          }
     }
     return res.send("Id is required to delete the user");
}
