import { Router } from 'express';
import authRoutes from './auth.routes.js';
import videoRoutes from './video.routes.js';
import userRoutes from './user.routes.js';

class ApiRoutes {
    constructor() {
        this.router = Router();
        this.initializeRoutes();
    }

    initializeRoutes() {
        console.log(':: Initializing API Routes ::');

        this.router.get('/', (_req, res) => {
            res.status(200).json({ 
                message: 'Welcome to Video Processing API',
                version: '1.0.0',
                endpoints: {
                    auth: '/api/auth',
                    videos: '/api/videos',
                    users: '/api/users'
                }
            });
        });

        this.router.use('/auth', authRoutes);
        this.router.use('/videos', videoRoutes);
        this.router.use('/users', userRoutes);
    }

    getRouter() {
        return this.router;
    }
}

export default new ApiRoutes().getRouter();
