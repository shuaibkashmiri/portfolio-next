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

const techColors = {
  "Node.js": { color: "text-green-500", icon: "FaNodeJs" },
  "React": { color: "text-cyan-400", icon: "RiReactjsLine" },
  "Next.js": { color: "text-white", icon: "SiNextdotjs" },
  "React Native": { color: "text-blue-400", icon: "TbBrandReactNative" },
  "TypeScript": { color: "text-blue-600", icon: "SiTypescript" },
  "JavaScript": { color: "text-yellow-400", icon: "FaJsSquare" },
  "MongoDB": { color: "text-green-500", icon: "SiMongodb" },
  "PostgreSQL": { color: "text-blue-400", icon: "SiPostgresql" },
  "HTML5": { color: "text-orange-500", icon: "FaHtml5" },
  "CSS3": { color: "text-blue-500", icon: "FaCss3Alt" },
  "AWS": { color: "text-orange-500", icon: "FaAws" },
  "Docker": { color: "text-blue-500", icon: "FaDocker" },
  "Git": { color: "text-orange-600", icon: "FaGitAlt" },
  "NestJS": { color: "text-red-600", icon: "SiNestjs" },
  "Express.js": { color: "text-gray-300", icon: "SiExpress" },
};

async function updateTechColors() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    for (const [techName, { color, icon }] of Object.entries(techColors)) {
      const result = await Technology.findOneAndUpdate(
        { name: techName },
        { $set: { color: color, icon: icon } },
        { new: true }
      );
      
      if (result) {
        console.log(`✅ Updated ${techName} -> ${color}`);
      } else {
        console.log(`⚠️  ${techName} not found in database`);
      }
    }

    console.log('\n✅ Successfully updated all technology colors!');
    process.exit(0);
  } catch (error) {
    console.error('Error updating technology colors:', error);
    process.exit(1);
  }
}

updateTechColors();
