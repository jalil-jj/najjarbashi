
const express = require('express');
const router = express.Router();

const protect = require('../middlewares/authMiddleware');
const admin = require('../middlewares/adminMiddleware');

const {
    createTicket,
    getMyTickets,
    getAllTickets,
    getTicketById,
    sendTicketMessage,
    closeTicket
} = require('../controllers/supportTicketController');

// مسیرهای ادمین
router.get('/admin/all', protect, admin, getAllTickets);
router.patch('/admin/:id/close', protect, admin, closeTicket);

// مسیرهای کاربر
router.post('/', protect, createTicket);
router.get('/my', protect, getMyTickets);
router.get('/:id', protect, getTicketById);
router.post('/:id/messages', protect, sendTicketMessage);

module.exports = router;
