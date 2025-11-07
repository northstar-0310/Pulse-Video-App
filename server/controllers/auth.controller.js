import jwt from 'jsonwebtoken';
import { User } from '../models/user.js';

export class AuthController {
    
    generateToken(userId) {
        return jwt.sign({ userId }, process.env.JWT_SECRET, {
            expiresIn: '7d'
        });
    }

    
    async register(req, res) {
        try {
            const { username, email, password, role } = req.body;

            
            const existingUser = await User.findOne({ 
                $or: [{ email }, { username }] 
            });

            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: 'User with this email or username already exists'
                });
            }

            
            const user = await User.create({
                username,
                email,
                password,
                role: role || 'editor'
            });

            
            const token = this.generateToken(user._id);

            res.status(201).json({
                success: true,
                message: 'User registered successfully',
                data: {
                    token,
                    user: {
                        id: user._id,
                        username: user.username,
                        email: user.email,
                        role: user.role
                    }
                }
            });
        } catch (error) {
            console.error('Register error:', error);
            res.status(500).json({
                success: false,
                message: 'Registration failed',
                error: error.message
            });
        }
    }

    
    async login(req, res) {
        try {
            const { email, password } = req.body;

            
            const user = await User.findOne({ email });

            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid credentials'
                });
            }

            
            const isMatch = await user.comparePassword(password);

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid credentials'
                });
            }

            
            const token = this.generateToken(user._id);

            res.json({
                success: true,
                message: 'Login successful',
                data: {
                    token,
                    user: {
                        id: user._id,
                        username: user.username,
                        email: user.email,
                        role: user.role
                    }
                }
            });
        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({
                success: false,
                message: 'Login failed',
                error: error.message
            });
        }
    }

    
    async getCurrentUser(req, res) {
        try {
            res.json({
                success: true,
                data: {
                    user: {
                        id: req.user._id,
                        username: req.user.username,
                        email: req.user.email,
                        role: req.user.role
                    }
                }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Failed to get user data',
                error: error.message
            });
        }
    }
}
