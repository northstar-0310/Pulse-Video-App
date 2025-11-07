import { Router } from 'express';
import { UserController } from '../controllers/user.controller.js';
import auth from '../middleware/auth.js';
import checkRole from '../middleware/rbac.js';

class UserRoutes {
    constructor() {
        this.router = Router();
        this.userController = new UserController();
        this.initializeRoutes();
    }

    initializeRoutes() {
        
        this.router.use(auth);

        
        this.router.get('/stats', (req, res) => 
            this.userController.getUserStats(req, res)
        );

        
        this.router.get(
            '/',
            checkRole('admin'),
            (req, res) => this.userController.getAllUsers(req, res)
        );

        this.router.patch(
            '/:id/role',
            checkRole('admin'),
            (req, res) => this.userController.updateUserRole(req, res)
        );
    }

    getRouter() {
        return this.router;
    }
}

export default new UserRoutes().getRouter();
