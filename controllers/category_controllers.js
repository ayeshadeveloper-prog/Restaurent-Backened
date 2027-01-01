const CategoryModel = require("../models/category_model");

// Get all categories
const getAllCategories = async (req, res) => {
    try {
        const categories = await CategoryModel.find().sort({ date: -1 });
        return res.status(200).json({
            status: "success",
            data: categories,
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: error.message || "Failed to fetch categories",
        });
    }
};

// Get single category by ID
const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await CategoryModel.findById(id);

        if (!category) {
            return res.status(404).json({
                status: "error",
                message: "Category not found",
            });
        }

        return res.status(200).json({
            status: "success",
            data: category,
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: error.message || "Failed to fetch category",
        });
    }
};

// Create a new category
const createCategory = async (req, res) => {
    try {
        const { name, description, status } = req.body;

        if (!name) {
            return res.status(400).json({
                status: "error",
                message: "Category name is required",
            });
        }

        const existingCategory = await CategoryModel.findOne({ name: name.trim() });
        if (existingCategory) {
            return res.status(400).json({
                status: "error",
                message: "Category already exists",
            });
        }

        const newCategory = await CategoryModel.create({
            name: name.trim(),
            description: description || "",
            status: status || "active",
        });

        return res.status(201).json({
            status: "success",
            message: "Category created successfully",
            data: newCategory,
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: error.message || "Failed to create category",
        });
    }
};

// Update category by ID
const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, status } = req.body;

        const updateData = {};
        if (name !== undefined) updateData.name = name.trim();
        if (description !== undefined) updateData.description = description;
        if (status !== undefined) updateData.status = status;

        const updatedCategory = await CategoryModel.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedCategory) {
            return res.status(404).json({
                status: "error",
                message: "Category not found",
            });
        }

        return res.status(200).json({
            status: "success",
            message: "Category updated successfully",
            data: updatedCategory,
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: error.message || "Failed to update category",
        });
    }
};

// Delete category by ID
const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedCategory = await CategoryModel.findByIdAndDelete(id);

        if (!deletedCategory) {
            return res.status(404).json({
                status: "error",
                message: "Category not found",
            });
        }

        return res.status(200).json({
            status: "success",
            message: "Category deleted successfully",
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: error.message || "Failed to delete category",
        });
    }
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
};
