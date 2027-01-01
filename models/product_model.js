const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    image: {
        type: String,
        required: true,
        trim: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true,
    },
    expiryDate: {
        type: Date,
        default: null,
    },
    description: {
        type: String,
        trim: true,
        default: "",
    },
    isFeatured: {
        type: Boolean,
        default: false,
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active",
    },
    date: {
        type: Date,
        default: Date.now,
    },
});

const ProductModel = mongoose.model("Product", productSchema);
module.exports = ProductModel;
