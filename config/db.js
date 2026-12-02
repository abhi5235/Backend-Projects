const mongoose = require("mongoose");

const connectDB = async () => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/jwt-auth")
        console.log("MongoDB is connected successfully");
    } catch (error) {
        console.log("Error connecting to database", error);
    }
}

module.exports = connectDB