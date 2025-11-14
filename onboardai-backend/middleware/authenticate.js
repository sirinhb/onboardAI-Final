import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export function authenticate(req, res, next){
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer')){
        const error = new Error('You are not authenticated');
        error.status = 401;
        return next(error);
    }
    const token = authHeader.split(' ')[1];

    try{
        const payload = jwt.verify(token, JWT_SECRET);
        req.user = {id: payload.id, role: payload.role, email: payload.email};
        next();
    } catch(err){
        const error = new Error('You are not authenticated');
        error.status = 401;
        return next(error);    }
}

export function authorizeRoles(...allowedRoles){
    return (req, res, next) =>{
        if(!allowedRoles.includes(req.user.role)){
            const error = new Error('Forbidden: insufficient permissions');
            error.status = 403;
            return next(error);
        }
        return next();
    };
}