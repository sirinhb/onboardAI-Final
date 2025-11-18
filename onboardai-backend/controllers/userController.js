import { createAUser, getUsers, deleteAUser, changePassword, updateUserRole } from "../services/userService.js";

export async function createUserHandler(req, res, next){
    try{
        const { email, password, firstName, lastName, role } = req.body;
        const newUser= await createAUser(email, password, firstName, lastName, role);
        res.status(201).json({
            message: 'User created succesfully',
            user: newUser.user,
            tempPassword: newUser.tempPassword
        });
    } catch (error){
        next(error);
    }
}

export async function getUsersHandler(req, res, next){
    try{
        const users = await getUsers();
        res.status(200).json({users});
    }catch(error){
        next(error);
    }
}

export async function deleteUserHandler(req, res, next){
    try{
        const id = parseInt(req.params.id);
        await deleteAUser(id);
        res.status(200).json({message: 'User deleted succesfully'});
    } catch (error){
        next(error);
    }
}

export async function changePasswordHandler(req, res, next) {
    try {
        const { currentPassword, newPassword } = req.body;
        const userId = req.user.id;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ 
                error: 'Current password and new password are required' 
            });
        }

        const updatedUser = await changePassword(userId, currentPassword, newPassword);
        
        res.status(200).json({
            message: 'Password changed successfully',
            user: updatedUser
        });
    } catch (error) {
        next(error);
    }
}

export async function getCurrentUserHandler(req, res, next) {
    try {
        // User info is already available from the authenticate middleware
        const user = {
            id: req.user.id,
            email: req.user.email,
            role: req.user.role
        };
        
        // For now, return a placeholder project lead
        // You can modify this logic based on your business requirements
        const projectLead = "John Smith"; // Replace with actual logic
        
        res.status(200).json({
            user,
            projectLead
        });
    } catch (error) {
        next(error);
    }
}

export async function updateUserRoleHandler(req, res, next) {
    try {
        const userId = parseInt(req.params.id);
        const { role } = req.body;
        
        if (!role) {
            return res.status(400).json({ error: 'Role is required' });
        }
        
        const updatedUser = await updateUserRole(userId, role);
        res.status(200).json({
            message: 'User role updated successfully',
            user: updatedUser
        });
    } catch (error) {
        next(error);
    }
}