const bcrypt = require('bcrypt');
const AuthModel = require('../models/auth_model');

// Get all users (excluding password)
const getAllUsers = async (req, res) => {
    try {
        const users = await AuthModel.find().select('-password').sort({ date: -1 });
        return res.status(200).json({
            status: 'success',
            data: users,
        });
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message || 'Failed to fetch users',
        });
    }
};

// Create a new user
const createUser = async (req, res) => {
    try {
        const { name, userName, email, password, role, status } = req.body;

        if (!userName || !email || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Username, email, and password are required',
            });
        }

        const existingUser = await AuthModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                status: 'error',
                message: 'Email already exists',
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await AuthModel.create({
            name: name || userName,
            userName,
            email,
            password: hashedPassword,
            role: role || 'customer',
            status: status || 'active',
        });

        const userResponse = newUser.toObject();
        delete userResponse.password;

        return res.status(201).json({
            status: 'success',
            message: 'User created successfully',
            data: userResponse,
        });
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message || 'Failed to create user',
        });
    }
};

// Update user by ID
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, userName, email, status, role } = req.body;

        const updateData = {};
        if (name !== undefined) updateData.name = name;
        if (userName !== undefined) updateData.userName = userName;
        if (email !== undefined) updateData.email = email;
        if (status !== undefined) updateData.status = status;
        if (role !== undefined) updateData.role = role;

        const updatedUser = await AuthModel.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found',
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'User updated successfully',
            data: updatedUser,
        });
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message || 'Failed to update user',
        });
    }
};

// Delete user by ID
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await AuthModel.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found',
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'User deleted successfully',
        });
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message || 'Failed to delete user',
        });
    }
};

module.exports = {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser,
};
