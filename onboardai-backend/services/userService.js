import { createUser, findUserByEmail, findAllUsers, deleteUser, findUserById, updateUserPassword, updateUser } from "../repositories/userRepo.js";
import bcrypt from 'bcryptjs';

export async function createAUser(email, password, firstName, lastName, role){
    const existingUser = await findUserByEmail(email);
    if(existingUser){
        const error = new Error(`User with this email already exists`);
        error.status = 409;
        throw error;
    }

    const tempPassword = password || generateTemporaryPassword();

    const hashedPassword = await bcrypt.hash(tempPassword, 12);

    const name = `${firstName} ${lastName}`;

    const newUser = await createUser({email, passwordHash: hashedPassword, name, role: role });
    
    return{
        user: newUser,
        tempPassword: !password ? tempPassword : undefined
    };
}

export async function getUsers(){
    return await findAllUsers();
}

export async function getProjectLead() {
    const users = await findAllUsers();
    const projectLead = users.find(user => user.role === 'PROJECT_LEAD');
    return projectLead ? projectLead.name : 'No Project Lead Assigned';
}



export async function deleteAUser(id){
    const result = await deleteUser(id);
    if(result) return result; 
    else{
        const error = new Error(`Cannot find user with id ${id}`);
        error.status = 404;
        throw error;
    }
}

export async function changePassword(userId, currentPassword, newPassword) {
    // Get user from database
    const user = await findUserById(userId);
    if (!user) {
        const error = new Error('User not found');
        error.status = 404;
        throw error;
    }

    // Verify current password
    const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isCurrentPasswordValid) {
        const error = new Error('Current password is incorrect');
        error.status = 400;
        throw error;
    }

    // Hash new password
    const newPasswordHash = await bcrypt.hash(newPassword, 12);

    // Update password in database
    const updatedUser = await updateUserPassword(userId, newPasswordHash);
    
    return updatedUser;
}

export async function updateUserRole(userId, role) {
    const user = await findUserById(userId);
    if (!user) {
        const error = new Error('User not found');
        error.status = 404;
        throw error;
    }
    
    return await updateUser(userId, { role });
}

function generateTemporaryPassword(){
    const length = 12;
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';
    let password = '';
    for(let i = 0; i< length; i++){
        password+= charset.charAt(Math.floor(Math.random()*charset.length));
    }
    return password;
}
