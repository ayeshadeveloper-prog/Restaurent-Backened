const mongoose = require("mongoose");

const categorySchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    description: {
        type: String,
        trim: true,
        default: "",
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

const CategoryModel = mongoose.model("Category", categorySchema);
module.exports = CategoryModel;
