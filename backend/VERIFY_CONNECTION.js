/**
 * Verification Script - Check MongoDB Connection
 * Run this to verify your MongoDB connection is working
 * 
 * Usage: node VERIFY_CONNECTION.js
 */

require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/instagram';

console.log('🔍 Verifying MongoDB Connection...\n');

if (!process.env.MONGODB_URI) {
  console.log('⚠️  MONGODB_URI not found in .env file');
  console.log('📝 Using default: mongodb://localhost:27017/instagram\n');
} else {
  console.log('✅ MONGODB_URI found in .env file');
  // Don't print the full URI for security, just show it's configured
  const uriParts = MONGODB_URI.split('@');
  if (uriParts.length > 1) {
    console.log(`📝 Connection: mongodb://***@${uriParts[1]}`);
  } else {
    console.log(`📝 Connection: ${MONGODB_URI.split('@')[0]}***`);
  }
  console.log('');
}

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('✅ MongoDB Connected Successfully!\n');
  
  // Get database name
  const dbName = mongoose.connection.db.databaseName;
  console.log(`📊 Database Name: ${dbName}`);
  
  // List collections
  const collections = await mongoose.connection.db.listCollections().toArray();
  console.log(`\n📁 Collections (${collections.length}):`);
  if (collections.length === 0) {
    console.log('   (No collections yet - this is normal for a new database)');
  } else {
    collections.forEach(col => {
      console.log(`   - ${col.name}`);
    });
  }
  
  // Test a simple operation
  try {
    const User = require('./models/User');
    const userCount = await User.countDocuments();
    console.log(`\n👥 Users in database: ${userCount}`);
    
    const Post = require('./models/Post');
    const postCount = await Post.countDocuments();
    console.log(`📸 Posts in database: ${postCount}`);
  } catch (err) {
    console.log('\n⚠️  Could not count documents (models may not be loaded)');
  }
  
  console.log('\n✅ All checks passed! Your MongoDB connection is working correctly.');
  console.log('💡 You can now start your server with: npm run dev\n');
  
  process.exit(0);
})
.catch(err => {
  console.error('❌ MongoDB Connection Failed!\n');
  console.error('Error:', err.message);
  console.error('\n💡 Troubleshooting:');
  console.error('   1. Check if MongoDB is running');
  console.error('   2. Verify MONGODB_URI in .env file is correct');
  console.error('   3. Check network connection (for MongoDB Atlas)');
  console.error('   4. Verify username/password are correct');
  console.error('   5. Check firewall/network access settings\n');
  process.exit(1);
});

