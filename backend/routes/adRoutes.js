
const express = require("express");
const router = express.Router();
const upload = require('../config/upload');

const {
  createAd,
  findAds,
  getLatestAds,
  getAdById,
  getMyAdById,
  updateAd,
  deleteAd,
  getMyAds
} = require("../controllers/adController");

const authMiddleware = require("../middlewares/authMiddleware");

// دریافت جدیدترین آگهی‌های فعال
router.get("/latest", getLatestAds);

// جست‌وجوی آگهی‌ها
router.get("/search", findAds);

// دریافت آگهی‌های کاربر واردشده
router.get("/my", authMiddleware, getMyAds);

// دریافت آگهی متعلق به کاربر برای ویرایش
router.get("/my/:id", authMiddleware, getMyAdById);

// دریافت جزئیات یک آگهی
router.get("/:id", getAdById);

// ثبت آگهی
router.post(
  "/",
  authMiddleware,
  upload.array('images', 5),
  createAd
);

// ویرایش آگهی
router.put("/:id", authMiddleware, updateAd);

// حذف آگهی
router.delete("/:id", authMiddleware, deleteAd);



module.exports = router;
