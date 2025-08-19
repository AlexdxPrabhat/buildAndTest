import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "./models/Course.js";
import cors from 'cors';

// Load environment variables
dotenv.config();

// Verify required environment variables
if (!process.env.MONGO_URI) {
    console.error("❌ MONGO_URI is not defined in environment variables");
    process.exit(1);
}

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("✅ MongoDB connected");
    } catch (err) {
        console.error("❌ MongoDB connection error:", err.message);
        process.exit(1);
    }
};

// GET all courses
app.get("/api/courses", async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (err) {
        console.error("Error fetching courses:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

// POST create new course
app.post("/api/courses", async (req, res) => {
    try {
        // Validate request body
        const { title, subtitle, description } = req.body;
        
        if (!title || !subtitle || !description) {
            return res.status(400).json({ 
                error: "Title, subtitle and description are required" 
            });
        }

        // Create new course
        const newCourse = new Course({
            title,
            subtitle,
            description
        });

        // Save to database
        const savedCourse = await newCourse.save();

        // Return success response
        res.status(201).json(savedCourse);

    } catch (err) {
        console.error("Error creating course:", err);
        res.status(500).json({ 
            error: "Internal server error",
            details: err.message 
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;
const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });
};

startServer();