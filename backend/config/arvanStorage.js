const { S3Client } = require('@aws-sdk/client-s3');

const arvanStorage = new S3Client({
  region: 'ir-central1',

  endpoint: process.env.ARVAN_ENDPOINT,

  credentials: {
    accessKeyId: process.env.ARVAN_ACCESS_KEY,
    secretAccessKey: process.env.ARVAN_SECRET_KEY,
  },

  forcePathStyle: true,
});

module.exports = arvanStorage;