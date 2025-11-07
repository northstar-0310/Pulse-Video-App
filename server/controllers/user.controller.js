import { User } from '../models/user.js';
import { Video } from '../models/Video.js';

export class UserController {
    
    async getAllUsers(req, res) {
        try {
            const users = await User.find().select('-password');
            
            res.json({
                success: true,
                count: users.length,
                data: { users }
            });
        } catch (error) {
            console.error('Get users error:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch users',
                error: error.message
            });
        }
    }

    
    async getUserStats(req, res) {
        try {
            const userId = req.user._id;

            const totalVideos = await Video.countDocuments({ userId });
            const processingVideos = await Video.countDocuments({ userId, status: 'processing' });
            const completedVideos = await Video.countDocuments({ userId, status: 'completed' });
            const failedVideos = await Video.countDocuments({ userId, status: 'failed' });
            const safeVideos = await Video.countDocuments({ userId, sensitivityFlag: 'safe' });
            const flaggedVideos = await Video.countDocuments({ userId, sensitivityFlag: 'flagged' });

            res.json({
                success: true,
                data: {
                    stats: {
                        totalVideos,
                        processingVideos,
                        completedVideos,
                        failedVideos,
                        safeVideos,
                        flaggedVideos
                    }
                }
            });
        } catch (error) {
            console.error('Get stats error:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch statistics',
                error: error.message
            });
        }
    }

    
    async updateUserRole(req, res) {
        try {
            const { role } = req.body;
            const userId = req.params.id;

            if (!['viewer', 'editor', 'admin'].includes(role)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid role'
                });
            }

            const user = await User.findByIdAndUpdate(
                userId,
                { role },
                { new: true }
            ).select('-password');

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            res.json({
                success: true,
                message: 'User role updated successfully',
                data: { user }
            });
        } catch (error) {
            console.error('Update role error:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to update user role',
                error: error.message
            });
        }
    }
}
