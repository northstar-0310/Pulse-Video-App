import { Router } from 'express';
import { VideoController } from '../controllers/video.controller.js';
import auth from '../middleware/auth.js';
import checkRole from '../middleware/rbac.js';
import upload from '../config/multer.js';

class VideoRoutes {
    constructor() {
        this.router = Router();
        this.videoController = new VideoController();
        this.initializeRoutes();
    }

    initializeRoutes() {
        this.router.use(auth);

        this.router.post(
            '/upload',
            checkRole('editor', 'admin'),
            upload.single('video'),
            (req, res) => this.videoController.uploadVideo(req, res)
        );

        this.router.get('/', (req, res) => 
            this.videoController.getVideos(req, res)
        );

        this.router.get('/:id', (req, res) => 
            this.videoController.getVideo(req, res)
        );

        this.router.get('/:id/stream', (req, res) => 
            this.videoController.streamVideo(req, res)
        );

        this.router.patch(
            '/:id',
            checkRole('editor', 'admin'),
            (req, res) => this.videoController.updateVideo(req, res)
        );

        this.router.delete(
            '/:id',
            checkRole('editor', 'admin'),
            (req, res) => this.videoController.deleteVideo(req, res)
        );
    }

    getRouter() {
        return this.router;
    }
}

export default new VideoRoutes().getRouter();
