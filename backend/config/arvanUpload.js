const {
    PutObjectCommand,
  } = require('@aws-sdk/client-s3');
  
  const crypto = require('crypto');
  const path = require('path');
  
  const arvanStorage = require('./arvanStorage');
  
  const uploadToArvan = async (file) => {
    const extension = path.extname(file.originalname).toLowerCase();
  
    const fileName = `${crypto.randomUUID()}${extension}`;
  
    await arvanStorage.send(
        new PutObjectCommand({
            Bucket: process.env.ARVAN_BUCKET,
            Key: `ads/${fileName}`,
            Body: file.buffer,
            ContentType: file.mimetype,
            ACL: 'public-read',
          })
    );
  
    return `ads/${fileName}`;
  };
  
  module.exports = uploadToArvan;