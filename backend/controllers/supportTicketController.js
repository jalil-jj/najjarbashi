
const SupportTicket = require('../models/SupportTicket');
const mongoose = require('mongoose');

// ثبت تیکت جدید
const createTicket = async (req, res) => {
    try {
        const { title, category, description } = req.body;

        if (!title || !category || !description) {
            return res.status(400).json({
                message: 'لطفاً تمام فیلدها را تکمیل کنید'
            });
        }

        const ticket = await SupportTicket.create({
            customer: req.customer._id,
            title: title.trim(),
            category: category.trim(),
            description: description.trim(),
            messages: []
        });

        return res.status(201).json({
            message: 'تیکت با موفقیت ثبت شد',
            ticket
        });

    } catch (error) {
        return res.status(500).json({
            message: 'خطا در ثبت تیکت',
            error: error.message
        });
    }
};

// دریافت تیکت‌های کاربر
const getMyTickets = async (req, res) => {
    try {
        const tickets = await SupportTicket.find({
            customer: req.customer._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            count: tickets.length,
            tickets
        });

    } catch (error) {
        return res.status(500).json({
            message: 'خطا در دریافت تیکت‌ها',
            error: error.message
        });
    }
};

// دریافت تمام تیکت‌ها برای ادمین
const getAllTickets = async (req, res) => {
    try {
        const tickets = await SupportTicket.find()
            .populate('customer', 'firstName lastName phone')
            .sort({ updatedAt: -1 });

        return res.status(200).json({
            count: tickets.length,
            tickets
        });

    } catch (error) {
        return res.status(500).json({
            message: 'خطا در دریافت تیکت‌ها',
            error: error.message
        });
    }
};

// دریافت جزئیات یک تیکت
const getTicketById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'شناسه تیکت معتبر نیست'
            });
        }

        const ticket = await SupportTicket.findById(id)
            .populate('customer', 'firstName lastName phone')
            .populate('messages.sender', 'firstName lastName');

        if (!ticket) {
            return res.status(404).json({
                message: 'تیکت پیدا نشد'
            });
        }

        const isOwner =
            ticket.customer._id.toString() === req.customer._id.toString();

        const isAdmin = req.customer.role === 'ADMIN';

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                message: 'اجازه دسترسی به این تیکت را ندارید'
            });
        }

        return res.status(200).json({
            ticket
        });

    } catch (error) {
        return res.status(500).json({
            message: 'خطا در دریافت تیکت',
            error: error.message
        });
    }
};

// ارسال پیام در تیکت
const sendTicketMessage = async (req, res) => {
    try {
        const { id } = req.params;
        const { message } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'شناسه تیکت معتبر نیست'
            });
        }

        if (!message || !message.trim()) {
            return res.status(400).json({
                message: 'متن پیام الزامی است'
            });
        }

        if (message.trim().length > 2000) {
            return res.status(400).json({
                message: 'حداکثر طول پیام ۲۰۰۰ کاراکتر است'
            });
        }

        const ticket = await SupportTicket.findById(id);

        if (!ticket) {
            return res.status(404).json({
                message: 'تیکت پیدا نشد'
            });
        }

        const isOwner =
            ticket.customer.toString() === req.customer._id.toString();

        const isAdmin = req.customer.role === 'ADMIN';

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                message: 'اجازه ارسال پیام در این تیکت را ندارید'
            });
        }

        if (ticket.status === 'CLOSED') {
            return res.status(400).json({
                message: 'این تیکت بسته شده است'
            });
        }

        ticket.messages.push({
            sender: req.customer._id,
            senderRole: isAdmin ? 'ADMIN' : 'CUSTOMER',
            message: message.trim()
        });

        ticket.status = isAdmin ? 'ANSWERED' : 'IN_PROGRESS';

        await ticket.save();

        return res.status(200).json({
            message: 'پیام با موفقیت ارسال شد',
            ticket
        });

    } catch (error) {
        return res.status(500).json({
            message: 'خطا در ارسال پیام',
            error: error.message
        });
    }
};

// بستن تیکت توسط ادمین
const closeTicket = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'شناسه تیکت معتبر نیست'
            });
        }

        const ticket = await SupportTicket.findById(id);

        if (!ticket) {
            return res.status(404).json({
                message: 'تیکت پیدا نشد'
            });
        }

        ticket.status = 'CLOSED';
        ticket.closedAt = new Date();

        await ticket.save();

        return res.status(200).json({
            message: 'تیکت با موفقیت بسته شد',
            ticket
        });

    } catch (error) {
        return res.status(500).json({
            message: 'خطا در بستن تیکت',
            error: error.message
        });
    }
};

module.exports = {
    createTicket,
    getMyTickets,
    getAllTickets,
    getTicketById,
    sendTicketMessage,
    closeTicket
};
