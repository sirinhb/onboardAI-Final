export function validateLogin(req, res, next){
    const {email, password} = req.body;
    const errors = [];

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
        errors.push('Valid email is required');
    }

    if (!password) {
        errors.push('Password is required');
    }

    if (errors.length > 0) {
        return res.status(400).json({ 
            error: 'Validation failed',
            details: errors 
        });
    }

    next();    
}

export function validateUserCreation(req, res, next) {
    const { email, firstName, lastName, role } = req.body;
    const errors = [];

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
        errors.push('Valid email is required');
    }

    if (!firstName || firstName.trim().length < 2) {
        errors.push('First name is required (min 2 characters)');
    }
    if (!lastName || lastName.trim().length < 2) {
        errors.push('Last name is required (min 2 characters)');
    }

    const validRoles = ['PROJECT_LEAD', 'NEW_HIRE', 'MANAGER', 'PRODUCT_OWNER'];
    if (!role || !validRoles.includes(role)) {
        errors.push(`Valid role is required: ${validRoles.join(', ')}`);
    }

    if (errors.length > 0) {
        return res.status(400).json({ 
            error: 'Validation failed',
            details: errors 
        });
    }

    next();
}