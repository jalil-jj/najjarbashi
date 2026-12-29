const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');

const {
    getPendingAds,
    approveAd,
    rejectAd,
    getAllAds,
    deleteAdByAdmin,
    changeAdStatus,
    getAllCustomers,
    getCustomerDetails,
    getCustomerAds
} = require('../controllers/adminController');

// امنیت تمام مسیرهای ادمین
router.use(authMiddleware);
router.use(adminMiddleware);

// مشاهده آگهی‌های منتظر تأیید
router.get('/ads/pending', getPendingAds);
router.patch('/ads/:id/approve', approveAd);
router.patch('/ads/:id/reject', rejectAd);
router.get('/ads', getAllAds);
router.delete('/ads/:id', deleteAdByAdmin);
router.patch('/ads/:id/status', changeAdStatus);
router.get('/customers', getAllCustomers);
router.get('/customers/:id', getCustomerDetails);
router.get('/customers/:id/ads', getCustomerAds);

module.exports = router;