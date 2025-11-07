import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import connectDB from './config/database.js';
import { initializeSocket } from './config/socket.js';
import errorHandler from './utils/errorHandler.js';
import apiRoutes from './routes/index.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class Server {
    constructor() {
        this.app = express();
        this.server = http.createServer(this.app);
        this.port = process.env.PORT || 5000;
        this.initialize();
    }

    initialize() {
        const io = initializeSocket(this.server);
        this.app.set('io', io);

        connectDB();

        this.setupMiddleware();

        this.createUploadsDirectory();

        this.setupRoutes();

        this.app.use(errorHandler);
    }

    setupMiddleware() {
        this.app.use(cors({
            origin: process.env.CLIENT_URL || 'http://localhost:5173',
            credentials: true
        }));
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    createUploadsDirectory() {
        const uploadsDir = path.join(__dirname, '../uploads');
        if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir, { recursive: true });
        }
    }

    setupRoutes() {
        this.app.get('/api/health', (req, res) => {
            res.json({ 
                status: 'OK', 
                message: 'Server is running',
                timestamp: new Date().toISOString()
            });
        });

        this.app.use('/api', apiRoutes);
    }

    start() {
        this.server.listen(this.port, () => {
            console.log(` Server running on port ${this.port}`);
            console.log(`📦 Environment: ${process.env.NODE_ENV || 'development'}`);
        });
    }
}

const server = new Server();
server.start();

export default server.app;
