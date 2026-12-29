
const Customer = require('../models/Customer');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');


// Register Customer
const registerCustomer = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            phone,
            password,
            confirmPassword,
            province,
            city
        } = req.body;

        // Check required fields
        if (
            !firstName ||
            !lastName ||
            !phone ||
            !password ||
            !confirmPassword ||
            !province ||
            !city
        ) {
            return res.status(400).json({
                message: 'Please fill in all fields'
            });
        }

        // Check passwords
        if (password !== confirmPassword) {
            return res.status(400).json({
                message: 'Passwords do not match'
            });
        }

        // Check existing customer
        const existingCustomer = await Customer.findOne({ phone });

        if (existingCustomer) {
            return res.status(409).json({
                message: 'Phone number already registered'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create customer
        const customer = await Customer.create({
            firstName,
            lastName,
            phone,
            password: hashedPassword,
            province,
            city
        });

        // Create JWT
        const token = jwt.sign(
            { id: customer._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Send response
        res.status(201).json({
            message: 'Customer registered successfully',
            token,
            customer: {
                id: customer._id,
                firstName: customer.firstName,
                lastName: customer.lastName,
                phone: customer.phone,
                province: customer.province,
                city: customer.city
            }
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};


//Login Customer
const loginCustomer = async (req, res) => {
    try {
        const { phone, password } = req.body;

        // Check required fields
        if (!phone || !password) {
            return res.status(400).json({
                message: 'Phone and password are required'
            });
        }

        // Find customer
        const customer = await Customer.findOne({ phone })
            .select('+password');

        if (!customer) {
            return res.status(401).json({
                message: 'Invalid phone or password'
            });
        }

        // Compare passwords
        const isPasswordCorrect = await bcrypt.compare(
            password,
            customer.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: 'Invalid phone or password'
            });
        }

        // Create JWT
        const token = jwt.sign(
            { id: customer._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            message: 'Login successful',
            token,
            customer: {
                id: customer._id,
                firstName: customer.firstName,
                lastName: customer.lastName,
                phone: customer.phone,
                province: customer.province,
                city: customer.city
            }
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

//Get My Profile
const getMyProfile = async (req, res) => {
    res.status(200).json({
        customer: {
            id: req.customer._id,
            firstName: req.customer.firstName,
            lastName: req.customer.lastName,
            phone: req.customer.phone,
            province: req.customer.province,
            city: req.customer.city,
            role: req.customer.role
        }
    });
};

// Update Customer Profile
const updateMyProfile = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            phone,
            province,
            city
        } = req.body;

        const customer = await Customer.findById(req.customer._id);

        if (!customer) {
            return res.status(404).json({
                message: 'Customer not found'
            });
        }

        // Update fields
        if (firstName) customer.firstName = firstName;
        if (lastName) customer.lastName = lastName;
        if (phone) customer.phone = phone;
        if (province) customer.province = province;
        if (city) customer.city = city;

        await customer.save();

        res.status(200).json({
            message: 'Profile updated successfully',
            customer: {
                id: customer._id,
                firstName: customer.firstName,
                lastName: customer.lastName,
                phone: customer.phone,
                province: customer.province,
                city: customer.city
            }
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Change Customer Password
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        // Check required fields
        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message: 'Please provide current and new password'
            });
        }

        // Check new password length
        if (newPassword.length < 6) {
            return res.status(400).json({
                message: 'New password must be at least 6 characters'
            });
        }

        // Check if new password is different
        if (currentPassword === newPassword) {
            return res.status(400).json({
                message: 'New password must be different'
            });
        }

        // Get customer with password
        const customer = await Customer.findById(req.customer._id)
            .select('+password');

        if (!customer) {
            return res.status(404).json({
                message: 'Customer not found'
            });
        }

        // Check current password
        const isPasswordCorrect = await bcrypt.compare(
            currentPassword,
            customer.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: 'Current password is incorrect'
            });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        customer.password = hashedPassword;

        await customer.save();

        res.status(200).json({
            message: 'Password changed successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Get All Customers
const getAllCustomers = async (req, res) => {
    try {
        const { province, city } = req.query;

        // Build filter
        const filter = {};

        if (province) {
            filter.province = province;
        }

        if (city) {
            filter.city = city;
        }

        // Find customers
        const customers = await Customer.find(filter)
            .select('-password')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: customers.length,
            customers
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Search Customer By Phone
const searchCustomerByPhone = async (req, res) => {
    try {
        const { phone } = req.query;

        if (!phone) {
            return res.status(400).json({
                message: 'Please provide a phone number'
            });
        }

        const customer = await Customer.findOne({ phone })
            .select('-password');

        if (!customer) {
            return res.status(404).json({
                message: 'Customer not found'
            });
        }

        res.status(200).json({
            customer
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Get Customer By ID
const getCustomerById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate customer ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid customer ID'
            });
        }

        // Find customer
        const customer = await Customer.findById(id)
            .select('-password');

        if (!customer) {
            return res.status(404).json({
                message: 'Customer not found'
            });
        }

        res.status(200).json({
            customer
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Delete Customer
const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate customer ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid customer ID'
            });
        }

        // Find customer
        const customer = await Customer.findById(id);

        if (!customer) {
            return res.status(404).json({
                message: 'Customer not found'
            });
        }

        // Prevent deleting admin account
        if (customer.role === 'ADMIN') {
            return res.status(403).json({
                message: 'Admin account cannot be deleted'
            });
        }

        await Customer.findByIdAndDelete(id);

        res.status(200).json({
            message: 'Customer deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// دریافت موجودی کیف پول

const getWalletBalance = async (req, res) => {
    try {
        const customer = await Customer.findById(req.customer._id)
            .select('wallet freeAdsUsed');

        if (!customer) {
            return res.status(404).json({
                message: 'کاربر پیدا نشد'
            });
        }

        const FREE_AD_LIMIT = 3;
        const freeAdsUsed = customer.freeAdsUsed || 0;
        const freeAdsRemaining = Math.max(
            0,
            FREE_AD_LIMIT - freeAdsUsed
        );

        return res.status(200).json({
            balance: customer.wallet.balance,
            currency: 'TOMAN',
            freeAdsUsed,
            freeAdsRemaining,
            freeAdsLimit: FREE_AD_LIMIT
        });

    } catch (error) {
        return res.status(500).json({
            message: 'خطا در دریافت اطلاعات کیف پول',
            error: error.message
        });
    }
};

// دریافت تاریخچه تراکنش‌های کیف پول
const getWalletTransactions = async (req, res) => {
    try {
        const WalletTransaction = require('../models/WalletTransaction');

        const transactions = await WalletTransaction.find({
            customer: req.customer._id
        })
            .sort({ createdAt: -1 })
            .populate('ad', 'category price')
            .limit(50);

        return res.status(200).json({
            count: transactions.length,
            currency: 'TOMAN',
            transactions
        });

    } catch (error) {
        return res.status(500).json({
            message: 'خطا در دریافت تاریخچه تراکنش‌ها',
            error: error.message
        });
    }
};

module.exports = {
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
};
