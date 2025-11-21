import {rateLimit} from 'express-rate-limit';

 const loginLimiter = rateLimit({
    windowMs: 15*60*1000, 
    max: 10,
    handler: (req, res, next) =>{
        const error = new Error('Too many login requests. Try again after 15 minutes');
        error.status = 429;
        next(error);
    },
    standardHeaders: true,
    legacyHeaders: false,
});

export default loginLimiter;