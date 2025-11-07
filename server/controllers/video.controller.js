import { Video } from '../models/Video.js';
import fs from 'fs';
import { getIO } from '../config/socket.js';
import { VideoProcessorService } from '../services/videoProcessor.js';
import { SensitivityAnalyzer } from '../services/sensitivityAnalyzer.js';

const videoProcessor = new VideoProcessorService();
const sensitivityAnalyzer = new SensitivityAnalyzer();

export class VideoController {
    
    async uploadVideo(req, res) {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: 'No video file uploaded'
                });
            }

            const { title, description } = req.body;

            
            const video = await Video.create({
                title: title || req.file.originalname,
                description: description || '',
                filename: req.file.filename,
                originalName: req.file.originalname,
                filePath: req.file.path,
                fileSize: req.file.size,
                mimeType: req.file.mimetype,
                userId: req.user._id,
                status: 'processing'
            });

            res.status(201).json({
                success: true,
                message: 'Video uploaded successfully',
                data: { video }
            });

            
            this.processVideoAsync(video._id, req.user._id.toString());

        } catch (error) {
            console.error('Upload error:', error);
            
            
            if (req.file && fs.existsSync(req.file.path)) {
                fs.unlinkSync(req.file.path);
            }
            
            res.status(500).json({
                success: false,
                message: 'Video upload failed',
                error: error.message
            });
        }
    }

    
    async processVideoAsync(videoId, userId) {
        const io = getIO();
        
        try {
            const video = await Video.findById(videoId);
            
            if (!video) return;

            
            io.to(userId).emit('processing-update', {
                videoId: video._id,
                progress: 25,
                status: 'Extracting metadata...'
            });

            const metadata = await videoProcessor.extractMetadata(video.filePath);
            video.duration = metadata.duration;
            video.resolution = metadata.resolution;
            video.processingProgress = 25;
            await video.save();

            
            io.to(userId).emit('processing-update', {
                videoId: video._id,
                progress: 50,
                status: 'Analyzing content...'
            });

            const sensitivityResult = await sensitivityAnalyzer.analyze(video.filePath, metadata);
            video.sensitivityFlag = sensitivityResult.flag;
            video.sensitivityScore = sensitivityResult.score;
            video.processingProgress = 50;
            await video.save();

            
            io.to(userId).emit('processing-update', {
                videoId: video._id,
                progress: 75,
                status: 'Optimizing video...'
            });

            
            await new Promise(resolve => setTimeout(resolve, 1000));
            video.processingProgress = 75;
            await video.save();

            
            video.status = 'completed';
            video.processingProgress = 100;
            video.processedDate = new Date();
            await video.save();

            io.to(userId).emit('processing-complete', {
                videoId: video._id,
                video: video
            });

        } catch (error) {
            console.error('Processing error:', error);
            
            const video = await Video.findById(videoId);
            if (video) {
                video.status = 'failed';
                await video.save();
                
                io.to(userId).emit('processing-failed', {
                    videoId: videoId,
                    message: 'Video processing failed'
                });
            }
        }
    }

    
    async getVideos(req, res) {
        try {
            const { status, sensitivityFlag, search } = req.query;
            
            
            const query = { userId: req.user._id };
            
            if (status) {
                query.status = status;
            }
            
            if (sensitivityFlag) {
                query.sensitivityFlag = sensitivityFlag;
            }
            
            if (search) {
                query.$or = [
                    { title: { $regex: search, $options: 'i' } },
                    { description: { $regex: search, $options: 'i' } }
                ];
            }

            const videos = await Video.find(query)
                .sort({ createdAt: -1 })
                .select('-filePath'); 

            res.json({
                success: true,
                count: videos.length,
                data: { videos }
            });
        } catch (error) {
            console.error('Get videos error:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch videos',
                error: error.message
            });
        }
    }

    async getVideo(req, res) {
        try {
            const video = await Video.findOne({
                _id: req.params.id,
                userId: req.user._id
            });

            if (!video) {
                return res.status(404).json({
                    success: false,
                    message: 'Video not found'
                });
            }

            res.json({
                success: true,
                data: { video }
            });
        } catch (error) {
            console.error('Get video error:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch video',
                error: error.message
            });
        }
    }

    async streamVideo(req, res) {
        try {
            const video = await Video.findOne({
                _id: req.params.id,
                userId: req.user._id
            });

            if (!video) {
                return res.status(404).json({
                    success: false,
                    message: 'Video not found'
                });
            }

            if (video.status !== 'completed') {
                return res.status(400).json({
                    success: false,
                    message: 'Video is still processing'
                });
            }

            const videoPath = video.filePath;
            const stat = fs.statSync(videoPath);
            const fileSize = stat.size;
            const range = req.headers.range;

            if (range) {
                const parts = range.replace(/bytes=/, '').split('-');
                const start = parseInt(parts[0], 10);
                const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
                const chunksize = (end - start) + 1;
                
                const file = fs.createReadStream(videoPath, { start, end });
                const head = {
                    'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                    'Accept-Ranges': 'bytes',
                    'Content-Length': chunksize,
                    'Content-Type': video.mimeType,
                };
                
                res.writeHead(206, head);
                file.pipe(res);
            } else {
                const head = {
                    'Content-Length': fileSize,
                    'Content-Type': video.mimeType,
                };
                
                res.writeHead(200, head);
                fs.createReadStream(videoPath).pipe(res);
            }
        } catch (error) {
            console.error('Stream video error:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to stream video',
                error: error.message
            });
        }
    }

    async deleteVideo(req, res) {
        try {
            const video = await Video.findOne({
                _id: req.params.id,
                userId: req.user._id
            });

            if (!video) {
                return res.status(404).json({
                    success: false,
                    message: 'Video not found'
                });
            }

            if (fs.existsSync(video.filePath)) {
                fs.unlinkSync(video.filePath);
            }

            await video.deleteOne();

            res.json({
                success: true,
                message: 'Video deleted successfully'
            });
        } catch (error) {
            console.error('Delete video error:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to delete video',
                error: error.message
            });
        }
    }

    async updateVideo(req, res) {
        try {
            const { title, description } = req.body;

            const video = await Video.findOne({
                _id: req.params.id,
                userId: req.user._id
            });

            if (!video) {
                return res.status(404).json({
                    success: false,
                    message: 'Video not found'
                });
            }

            if (title) video.title = title;
            if (description) video.description = description;

            await video.save();

            res.json({
                success: true,
                message: 'Video updated successfully',
                data: { video }
            });
        } catch (error) {
            console.error('Update video error:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to update video',
                error: error.message
            });
        }
    }
}
