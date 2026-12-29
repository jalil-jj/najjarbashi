require('dotenv').config();

const { HeadBucketCommand } = require('@aws-sdk/client-s3');
const arvanStorage = require('./config/arvanStorage');

const testConnection = async () => {
  try {
    await arvanStorage.send(
      new HeadBucketCommand({
        Bucket: process.env.ARVAN_BUCKET,
      })
    );

    console.log('Arvan Storage Connected Successfully!');
  } catch (error) {
    console.log('Arvan Storage Connection Failed!');
    console.log('Error:', error.name);
    console.log('Message:', error.message);
  }
};

testConnection();