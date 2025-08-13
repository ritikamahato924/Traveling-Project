const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "traveling_DEV",
    allowedFormats: ["png", "jpg", "jpeg", "pdf"], 
  },
});

//2 things we've have to exports
module.exports = {
    cloudinary,
    storage,
};