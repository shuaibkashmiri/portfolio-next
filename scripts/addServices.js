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

const newServices = [
  {
    title: "AI-Powered Mobile Applications",
    description: "Intelligent mobile applications for iOS and Android with AI features like image recognition, natural language processing, and predictive analytics. Built with React Native and cutting-edge Machine Learning models.",
    icon: "FaUserTie",
    features: [
      "AI Image Recognition & Processing",
      "Natural Language Processing (NLP)",
      "Cross-Platform Development",
      "Real-time AI Predictions",
    ],
    order: 8,
  },
  {
    title: "Custom AI Solutions & Integrations",
    description: "Tailored Artificial Intelligence solutions including chatbots, recommendation systems, and AI-powered automation for your existing applications. Leverage Machine Learning and Deep Learning to transform your business.",
    icon: "FaPlus",
    features: [
      "AI Chatbot Development",
      "ML-based Recommendation Engines",
      "Automated AI Workflows",
      "Custom Neural Network Solutions",
    ],
    order: 9,
  },
];

async function addServices() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Add new services
    for (const service of newServices) {
      await Service.create(service);
      console.log(`✅ Added service: ${service.title}`);
    }

    console.log('\n✅ Successfully added 2 new services!');
    process.exit(0);
  } catch (error) {
    console.error('Error adding services:', error);
    process.exit(1);
  }
}

addServices();
