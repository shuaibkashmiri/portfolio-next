const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Error: MONGODB_URI is not defined in .env.local');
  process.exit(1);
}

const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  name: String,
  role: String,
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function updateAdminUser() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Delete old admin users
    await User.deleteMany({ role: 'admin' });
    console.log('✅ Removed old admin users');

    // Create new admin user with updated credentials
    const hashedPassword = await bcrypt.hash('Doubtfullmind', 10);
    await User.create({
      email: 'admin@shoaibcodes.info',
      password: hashedPassword,
      name: 'Admin Shoaib Codes',
      role: 'admin',
    });
    console.log('✅ Created new admin user');

    console.log('\n✅ Admin credentials updated successfully!');
    console.log('\nNew Admin credentials:');
    console.log('Email: admin@shoaibcodes.info');
    console.log('Password: Doubtfullmind');
    
    process.exit(0);
  } catch (error) {
    console.error('Error updating admin user:', error);
    process.exit(1);
  }
}

updateAdminUser();
