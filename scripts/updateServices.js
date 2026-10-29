const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Error: MONGODB_URI is not defined in .env.local');
  process.exit(1);
}

const ServiceSchema = new mongoose.Schema({
  title: String,
  description: String,
  icon: String,
  features: [String],
  order: Number,
}, { timestamps: true });

const Service = mongoose.models.Service || mongoose.model('Service', ServiceSchema);

async function updateServices() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Update E-Commerce Solutions
    await Service.findOneAndUpdate(
      { title: "E-Commerce Solutions" },
      {
        description: "Scalable e-commerce platforms with AI-powered product recommendations, intelligent inventory management, and automated customer support for both single and multiple vendors.",
        features: [
          "AI Product Recommendations",
          "Smart Inventory Management",
          "Payment Integration",
          "Vendor Management",
        ]
      }
    );
    console.log('✅ Updated E-Commerce Solutions');

    // Update Hospital & School Management System
    await Service.findOneAndUpdate(
      { title: "Hospital & School Management System" },
      {
        description: "Comprehensive AI-enhanced management system for healthcare and educational institutions with intelligent scheduling, predictive analytics, and integrated modules for both sectors.",
        features: [
          "AI-Powered Scheduling",
          "Patient/Student Records",
          "Predictive Resource Management",
          "Billing & Fee Management",
        ]
      }
    );
    console.log('✅ Updated Hospital & School Management System');

    // Update Online Learning Platform
    await Service.findOneAndUpdate(
      { title: "Online Learning Platform" },
      {
        description: "Feature-rich e-learning platform with AI-driven personalized learning paths, live classes, adaptive course recommendations, and intelligent student progress tracking.",
        features: [
          "AI Personalized Learning Paths",
          "Live Interactive Classes",
          "Smart Progress Tracking",
          "Automated Certificate Generation",
        ]
      }
    );
    console.log('✅ Updated Online Learning Platform');

    console.log('\n✅ Successfully updated services with AI features!');
    process.exit(0);
  } catch (error) {
    console.error('Error updating services:', error);
    process.exit(1);
  }
}

updateServices();
