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

async function replaceTechnology() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Delete Tailwind CSS
    const deleted = await Technology.findOneAndDelete({ name: "Tailwind CSS" });
    if (deleted) {
      console.log('✅ Deleted Tailwind CSS');
    }

    // Add NestJS
    await Technology.create({
      name: "NestJS",
      icon: "SiNestjs",
      color: "text-red-600",
      duration: 3.5,
      order: 14,
    });
    console.log('✅ Added NestJS');

    console.log('\n✅ Successfully replaced Tailwind CSS with NestJS!');
    process.exit(0);
  } catch (error) {
    console.error('Error replacing technology:', error);
    process.exit(1);
  }
}

replaceTechnology();
