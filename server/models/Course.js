import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
  // Removed the createdAt field
});

const Course = mongoose.model('Course', courseSchema);
export default Course;