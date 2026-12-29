
const mongoose = require('mongoose');

const Ad = require('../models/Ad');
const Customer = require('../models/Customer');
const WalletTransaction = require('../models/WalletTransaction');

const {
    calculateAdFee
} = require('../services/walletService');

const {
    FREE_AD_LIMIT
} = require('../config/adPricing');


// ==========================================
// مشاهده آگهی‌های منتظر تأیید
// ==========================================

const getPendingAds = async (req, res) => {
    try {
        const ads = await Ad.find({ status: 'PENDING' })
            .populate(
                'seller',
                'firstName lastName phone province city'
            )
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: ads.length,
            ads
        });

    } catch (error) {
        console.error('Get Pending Ads Error:', error);

        return res.status(500).json({
            success: false,
            message: 'خطا در دریافت آگهی‌ها'
        });
    }
};


// ==========================================
// تأیید آگهی و محاسبه هزینه
// ==========================================

const approveAd = async (req, res) => {
    let session;

    try {
        session = await mongoose.startSession();

        let approvedAd = null;
        let fee = 0;

        await session.withTransaction(async () => {

            // فقط آگهی در انتظار تأیید قابل بررسی است
            const ad = await Ad.findOne({
                _id: req.params.id,
                status: 'PENDING'
            }).session(session);

            if (!ad) {
                throw new Error('AD_NOT_PENDING');
            }

            // دریافت اطلاعات فروشنده
            const customer = await Customer.findById(ad.seller)
                .session(session);

            if (!customer) {
                throw new Error('CUSTOMER_NOT_FOUND');
            }

            // محاسبه هزینه آگهی
            fee = await calculateAdFee(
                customer._id,
                ad.category,
                session
            );

            const balanceBefore = Number(
                customer.wallet?.balance || 0
            );

            // ----------------------------------
            // آگهی رایگان
            // ----------------------------------

            if (fee === 0) {

                const updatedCustomer =
                    await Customer.findOneAndUpdate(
                        {
                            _id: customer._id,

                            $or: [
                                {
                                    freeAdsUsed: {
                                        $lt: FREE_AD_LIMIT
                                    }
                                },
                                {
                                    freeAdsUsed: {
                                        $exists: false
                                    }
                                }
                            ]
                        },
                        {
                            $inc: {
                                freeAdsUsed: 1
                            }
                        },
                        {
                            new: true,
                            session
                        }
                    );

                if (!updatedCustomer) {
                    throw new Error('FREE_QUOTA_CONFLICT');
                }
            }

            // ----------------------------------
            // آگهی پولی
            // ----------------------------------

            else {

                const updatedCustomer =
                    await Customer.findOneAndUpdate(
                        {
                            _id: customer._id,
                            'wallet.balance': {
                                $gte: fee
                            }
                        },
                        {
                            $inc: {
                                'wallet.balance': -fee
                            }
                        },
                        {
                            new: true,
                            session
                        }
                    );

                if (!updatedCustomer) {
                    throw new Error('INSUFFICIENT_BALANCE');
                }

                // ثبت تراکنش مالی
                await WalletTransaction.create(
                    [{
                        customer: customer._id,
                        type: 'AD_FEE',
                        amount: fee,
                        balanceBefore,
                        balanceAfter:
                            updatedCustomer.wallet.balance,
                        description: 'هزینه تأیید آگهی',
                        ad: ad._id
                    }],
                    {
                        session
                    }
                );
            }

            // ----------------------------------
            // ثبت اطلاعات مالی آگهی
            // ----------------------------------

            ad.adFee = fee;
            ad.isFree = fee === 0;
            ad.status = 'ACTIVE';
            ad.rejectionReason = null;

            await ad.save({ session });

            approvedAd = ad;
        });

        return res.status(200).json({
            success: true,
            message: 'آگهی با موفقیت تأیید شد',
            fee,
            ad: approvedAd
        });

    } catch (error) {

        if (error.message === 'AD_NOT_PENDING') {
            return res.status(400).json({
                success: false,
                message: 'این آگهی در انتظار تأیید نیست'
            });
        }

        if (error.message === 'CUSTOMER_NOT_FOUND') {
            return res.status(404).json({
                success: false,
                message: 'فروشنده پیدا نشد'
            });
        }

        if (error.message === 'INSUFFICIENT_BALANCE') {
            return res.status(400).json({
                success: false,
                message: 'موجودی کیف پول فروشنده کافی نیست'
            });
        }

        if (error.message === 'FREE_QUOTA_CONFLICT') {
            return res.status(409).json({
                success: false,
                message: 'سهمیه رایگان تغییر کرده است؛ دوباره تلاش کنید'
            });
        }

        console.error('Approve Ad Error:', error);

        return res.status(500).json({
            success: false,
            message: 'خطا در تأیید آگهی',
            error: error.message
        });

    } finally {
        if (session) {
            await session.endSession();
        }
    }
};


// ==========================================
// رد آگهی
// ==========================================

const rejectAd = async (req, res) => {
    try {
        const { rejectionReason } = req.body;

        if (
            typeof rejectionReason !== 'string' ||
            !rejectionReason.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: 'لطفاً دلیل رد آگهی را وارد کنید'
            });
        }

        const ad = await Ad.findById(req.params.id);

        if (!ad) {
            return res.status(404).json({
                success: false,
                message: 'آگهی پیدا نشد'
            });
        }

        if (ad.status !== 'PENDING') {
            return res.status(400).json({
                success: false,
                message: 'این آگهی در انتظار بررسی نیست'
            });
        }

        ad.status = 'REJECTED';
        ad.rejectionReason = rejectionReason.trim();

        await ad.save();

        return res.status(200).json({
            success: true,
            message: 'آگهی با موفقیت رد شد',
            ad
        });

    } catch (error) {
        console.error('Reject Ad Error:', error);

        return res.status(500).json({
            success: false,
            message: 'خطا در رد آگهی',
            error: error.message
        });
    }
};


// ==========================================
// مشاهده تمام آگهی‌ها با فیلتر وضعیت
// ==========================================

const getAllAds = async (req, res) => {
    try {
        const { status } = req.query;

        const allowedStatuses = [
            'PENDING',
            'ACTIVE',
            'REJECTED',
            'SOLD',
            'INACTIVE'
        ];

        const filter = {};

        if (status) {
            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: 'وضعیت واردشده معتبر نیست'
                });
            }

            filter.status = status;
        }

        const ads = await Ad.find(filter)
            .populate(
                'seller',
                'firstName lastName phone province city'
            )
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: ads.length,
            ads
        });

    } catch (error) {
        console.error('Get All Ads Error:', error);

        return res.status(500).json({
            success: false,
            message: 'خطا در دریافت آگهی‌ها',
            error: error.message
        });
    }
};


// ==========================================
// حذف آگهی توسط ادمین
// ==========================================

const deleteAdByAdmin = async (req, res) => {
    try {
        const ad = await Ad.findById(req.params.id);

        if (!ad) {
            return res.status(404).json({
                success: false,
                message: 'آگهی پیدا نشد'
            });
        }

        await Ad.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            success: true,
            message: 'آگهی با موفقیت حذف شد'
        });

    } catch (error) {
        console.error('Delete Ad Error:', error);

        return res.status(500).json({
            success: false,
            message: 'خطا در حذف آگهی',
            error: error.message
        });
    }
};


// ==========================================
// تغییر وضعیت آگهی
// ==========================================

const changeAdStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!['ACTIVE', 'INACTIVE'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'وضعیت واردشده معتبر نیست'
            });
        }

        const ad = await Ad.findById(req.params.id);

        if (!ad) {
            return res.status(404).json({
                success: false,
                message: 'آگهی پیدا نشد'
            });
        }

        if (!['ACTIVE', 'INACTIVE'].includes(ad.status)) {
            return res.status(400).json({
                success: false,
                message: 'فقط آگهی فعال یا غیرفعال قابل تغییر وضعیت است'
            });
        }

        ad.status = status;

        await ad.save();

        return res.status(200).json({
            success: true,
            message: 'وضعیت آگهی با موفقیت تغییر کرد',
            ad
        });

    } catch (error) {
        console.error('Change Ad Status Error:', error);

        return res.status(500).json({
            success: false,
            message: 'خطا در تغییر وضعیت آگهی',
            error: error.message
        });
    }
};


// ==========================================
// دریافت تمام کاربران برای ادمین
// ==========================================

const getAllCustomers = async (req, res) => {
    try {
        const customers = await Customer.find()
            .select('-password')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: customers.length,
            customers
        });

    } catch (error) {
        console.error('Get All Customers Error:', error);

        return res.status(500).json({
            success: false,
            message: 'خطا در دریافت کاربران',
            error: error.message
        });
    }
};


// ==========================================
// دریافت جزئیات یک کاربر
// ==========================================

const getCustomerDetails = async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id)
            .select('-password');

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: 'کاربر پیدا نشد'
            });
        }

        const ads = await Ad.find({
            seller: customer._id
        });

        const stats = {
            totalAds: ads.length,
            activeAds: ads.filter(
                ad => ad.status === 'ACTIVE'
            ).length,
            pendingAds: ads.filter(
                ad => ad.status === 'PENDING'
            ).length,
            rejectedAds: ads.filter(
                ad => ad.status === 'REJECTED'
            ).length,
            soldAds: ads.filter(
                ad => ad.status === 'SOLD'
            ).length
        };

        return res.status(200).json({
            success: true,
            customer,
            stats
        });

    } catch (error) {
        console.error('Get Customer Details Error:', error);

        return res.status(500).json({
            success: false,
            message: 'خطا در دریافت جزئیات کاربر',
            error: error.message
        });
    }
};


// ==========================================
// دریافت تمام آگهی‌های یک کاربر
// ==========================================

const getCustomerAds = async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: 'کاربر پیدا نشد'
            });
        }

        const ads = await Ad.find({
            seller: customer._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: ads.length,
            ads
        });

    } catch (error) {
        console.error('Get Customer Ads Error:', error);

        return res.status(500).json({
            success: false,
            message: 'خطا در دریافت آگهی‌های کاربر',
            error: error.message
        });
    }
};


// ==========================================
// خروجی توابع کنترلر
// ==========================================

module.exports = {
    getPendingAds,
    approveAd,
    rejectAd,
    getAllAds,
    deleteAdByAdmin,
    changeAdStatus,
    getAllCustomers,
    getCustomerDetails,
    getCustomerAds
};
