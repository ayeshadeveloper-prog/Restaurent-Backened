const ProductModel = require("../models/product_model");

// Get all products
const getAllProducts = async (req, res) => {
    try {
        const products = await ProductModel.find()
            .populate("category", "name")
            .sort({ date: -1 });
        return res.status(200).json({
            status: "success",
            data: products,
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: error.message || "Failed to fetch products",
        });
    }
};

// Get single product by ID
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await ProductModel.findById(id).populate("category", "name");

        if (!product) {
            return res.status(404).json({
                status: "error",
                message: "Product not found",
            });
        }

        return res.status(200).json({
            status: "success",
            data: product,
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: error.message || "Failed to fetch product",
        });
    }
};

// Create a new product
const createProduct = async (req, res) => {
    try {
        const { name, image, price, category, expiryDate, description, isFeatured, status } = req.body;

        if (!name || !image || price === undefined || price === null || !category) {
            return res.status(400).json({
                status: "error",
                message: "Name, image, price, and category are required",
            });
        }

        const newProduct = await ProductModel.create({
            name,
            image,
            price: Number(price),
            category,
            expiryDate: expiryDate || null,
            description: description || "",
            isFeatured: Boolean(isFeatured),
            status: status || "active",
        });

        return res.status(201).json({
            status: "success",
            message: "Product created successfully",
            data: newProduct,
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: error.message || "Failed to create product",
        });
    }
};

// Update product by ID
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, image, price, category, expiryDate, description, isFeatured, status } = req.body;

        const updateData = {};
        if (name !== undefined) updateData.name = name;
        if (image !== undefined) updateData.image = image;
        if (price !== undefined) updateData.price = Number(price);
        if (category !== undefined) updateData.category = category;
        if (expiryDate !== undefined) updateData.expiryDate = expiryDate || null;
        if (description !== undefined) updateData.description = description;
        if (isFeatured !== undefined) updateData.isFeatured = Boolean(isFeatured);
        if (status !== undefined) updateData.status = status;

        const updatedProduct = await ProductModel.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                status: "error",
                message: "Product not found",
            });
        }

        return res.status(200).json({
            status: "success",
            message: "Product updated successfully",
            data: updatedProduct,
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: error.message || "Failed to update product",
        });
    }
};

// Delete product by ID
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedProduct = await ProductModel.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({
                status: "error",
                message: "Product not found",
            });
        }

        return res.status(200).json({
            status: "success",
            message: "Product deleted successfully",
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: error.message || "Failed to delete product",
        });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
