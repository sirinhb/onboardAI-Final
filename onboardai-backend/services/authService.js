import bcrypt from 'bcryptjs';
import {findUserByEmail} from '../repositories/userRepo.js'
import jwt from 'jsonwebtoken';

const JWT_SECRET= process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN;

export async function logIn(email, password){
    const user = await findUserByEmail(email);
    if(!user){
        const error = new Error('Invalid credentials');
        error.status = 401;
        throw error;
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if(!isMatch){
        const error = new Error('Invalid credentials');
        error.status = 401;
        throw error;
    }

    const accessToken = jwt.sign({id:user.id, role: user.role, email: user.email}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});
    
    return {
        user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
        },
        token: accessToken
    };
};