const mongoose = require("mongoose");

const authSchema = mongoose.Schema({
    name: {
        type: String,
        trim: true,
        default: ""
    },
    userName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        validate: {
            validator: function (value) {
                return /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(value)
            },
            message: props => `${props.value} is not a valid email`
        }
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
    role: {
        type: String,
        required: true,
        default:"customer"
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    },
    date: {
        type: Date,
        default: Date.now
    }
})

const AuthModel = mongoose.model('User', authSchema)
module.exports = AuthModel