const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Error: MONGODB_URI is not defined in .env.local');
  process.exit(1);
}

const SiteSettingsSchema = new mongoose.Schema({
  aboutText: String,
  fullName: String,
  heroName: String,
  heroTitle: String,
  heroPrefixText: String,
  heroSubtitle: String,
  heroAnimatedTexts: [String],
  profileImage: String,
  aboutImage: String,
  logo: String,
  contactEmail: String,
  contactEmailAlt: String,
  pingEmail: String,
  contactPhone: String,
  location: String,
  githubUrl: String,
  linkedinUrl: String,
  instagramUrl: String,
  facebookUrl: String,
  yearsOfExperience: String,
  projectsCompleted: String,
  cvPath: String,
}, { timestamps: true });

const SiteSettings = mongoose.models.SiteSettings || mongoose.model('SiteSettings', SiteSettingsSchema);

async function addEmailFields() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Update site settings with new email fields
    const result = await SiteSettings.findOneAndUpdate(
      {},
      {
        $set: {
          contactEmailAlt: 'contact@shoaibcodes.info',
          pingEmail: 'ping@shoaibcodes.info',
        }
      },
      { new: true }
    );

    if (result) {
      console.log('✅ Added new email fields to site settings');
      console.log('Contact Email Alt:', result.contactEmailAlt);
      console.log('Ping Email:', result.pingEmail);
    } else {
      console.log('⚠️  No site settings found');
    }

    console.log('\n✅ Successfully updated site settings!');
    process.exit(0);
  } catch (error) {
    console.error('Error updating site settings:', error);
    process.exit(1);
  }
}

addEmailFields();
