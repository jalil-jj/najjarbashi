
const express = require('express');
const router = express.Router();
const admin = require('../middlewares/adminMiddleware');

const {
    registerCustomer,
    loginCustomer,
    getMyProfile,
    updateMyProfile,
    changePassword,
    getAllCustomers,
    searchCustomerByPhone,
    getCustomerById,
    deleteCustomer,
    getWalletBalance,
    getWalletTransactions
} = require('../controllers/customerController');

const protect = require('../middlewares/authMiddleware');

router.post('/register', registerCustomer);
router.post('/login', loginCustomer);
router.get('/profile', protect, getMyProfile);
router.put('/profile', protect, updateMyProfile);
router.put('/change-password', protect, changePassword);
router.get('/', protect, admin, getAllCustomers);
router.get('/search', protect, admin, searchCustomerByPhone);
router.get('/wallet/balance', protect, getWalletBalance);
router.get('/wallet/transactions', protect, getWalletTransactions);
router.get('/:id', protect, admin, getCustomerById);
router.delete('/:id', protect, admin, deleteCustomer);

module.exports = router;

