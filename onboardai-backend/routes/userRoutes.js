import express from 'express';
import {createUserHandler, getUsersHandler, deleteUserHandler, changePasswordHandler, updateUserRoleHandler, getCurrentUserHandler} from '../controllers/userController.js';
import {authenticate} from '../middleware/authenticate.js';
import {authorizeRoles} from '../middleware/authenticate.js';
import {validateUserCreation} from '../middleware/validation.js';

const router = express.Router();

// Routes that any authenticated user can access
router.get('/me', authenticate, getCurrentUserHandler);
router.put('/change-password', authenticate, changePasswordHandler);

// Apply role authorization for other routes
router.use(authenticate);
router.use(authorizeRoles('PROJECT_LEAD'));

router.post('/', validateUserCreation, createUserHandler);
router.get('/', getUsersHandler);
router.put('/:id/role', updateUserRoleHandler);
router.delete('/:id', deleteUserHandler)

export default router;