import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class MulterConfig {
    constructor() {
        this.uploadsDir = path.join(__dirname, '../../uploads');
        this.ensureUploadsDirExists();
    }

    ensureUploadsDirExists() {
        if (!fs.existsSync(this.uploadsDir)) {
            fs.mkdirSync(this.uploadsDir, { recursive: true });
        }
    }

    getStorage() {
        return multer.diskStorage({
            destination: (req, file, cb) => {
                cb(null, this.uploadsDir);
            },
            filename: (req, file, cb) => {
                const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
                cb(null, 'video-' + uniqueSuffix + path.extname(file.originalname));
            }
        });
    }

    fileFilter(req, file, cb) {
        const allowedTypes = ['.mp4', '.mov', '.avi', '.mkv', '.webm'];
        const ext = path.extname(file.originalname).toLowerCase();
        
        if (allowedTypes.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only video files are allowed.'), false);
        }
    }

    getUploadMiddleware() {
        return multer({
            storage: this.getStorage(),
            fileFilter: this.fileFilter,
            limits: {
                fileSize: 100 * 1024 * 1024 // 100MB limit
            }
        });
    }
}

const multerConfig = new MulterConfig();
export default multerConfig.getUploadMiddleware();
