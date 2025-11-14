import { logIn } from "../services/authService.js";

export async function logInHandler(req, res, next){
    const { email, password } = req.body;

    try{
        const {user, token}= await logIn(email, password);
        res.status(200).json({
            message: 'Login succesful',
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role
            },
            token
        });
    } catch(error){
        next(error);
    }
    
}