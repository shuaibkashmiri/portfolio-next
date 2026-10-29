const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Error: MONGODB_URI is not defined in .env.local');
  process.exit(1);
}

const TechnologySchema = new mongoose.Schema({
  name: String,
  icon: String,
  color: String,
  duration: Number,
  order: Number,
}, { timestamps: true });

const Technology = mongoose.models.Technology || mongoose.model('Technology', TechnologySchema);

const newTechnologies = [
  { 
    name: "AWS", 
    icon: "FaAws", 
    color: "text-orange-500", 
    duration: 3.5, 
    order: 11 
  },
  { 
    name: "Docker", 
    icon: "FaDocker", 
    color: "text-blue-500", 
    duration: 4, 
    order: 12 
  },
  { 
    name: "Git", 
    icon: "FaGitAlt", 
    color: "text-orange-600", 
    duration: 3, 
    order: 13 
  },
  { 
    name: "Tailwind CSS", 
    icon: "SiTailwindcss", 
    color: "text-cyan-400", 
    duration: 2.5, 
    order: 14 
  },
  { 
    name: "Express.js", 
    icon: "SiExpress", 
    color: "text-gray-400", 
    duration: 5, 
    order: 15 
  },
];

async function addTechnologies() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Add new technologies
    for (const tech of newTechnologies) {
      await Technology.create(tech);
      console.log(`✅ Added technology: ${tech.name}`);
    }

    console.log('\n✅ Successfully added 5 new technologies!');
    console.log('\nTotal technologies now: 15');
    process.exit(0);
  } catch (error) {
    console.error('Error adding technologies:', error);
    process.exit(1);
  }
}

addTechnologies();
