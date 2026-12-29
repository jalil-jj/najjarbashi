const multer = require('multer');

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 5 * 1024 * 1024, // حداکثر ۵ مگابایت برای هر عکس
    files: 5, // حداکثر ۵ عکس
  },

  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('فقط فایل تصویری مجاز است'));
    }
  },
});

module.exports = upload;