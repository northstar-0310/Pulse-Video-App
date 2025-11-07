import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller.js';
import auth from '../middleware/auth.js';

class AuthRoutes {
    constructor() {
        this.router = Router();
        this.authController = new AuthController();
        this.initializeRoutes();
    }

    initializeRoutes() {
        
        this.router.post('/register', (req, res) => 
            this.authController.register(req, res)
        );

        this.router.post('/login', (req, res) => 
            this.authController.login(req, res)
        );

        
        this.router.get('/me', auth, (req, res) => 
            this.authController.getCurrentUser(req, res)
        );
    }

    getRouter() {
        return this.router;
    }
}

export default new AuthRoutes().getRouter();
