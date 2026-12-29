
const mongoose = require('mongoose');

const walletTransactionSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Customer',
            required: true
        },

        type: {
            type: String,
            enum: ['CHARGE', 'AD_FEE', 'REFUND'],
            required: true
        },

        amount: {
            type: Number,
            required: true,
            min: 1
        },

        balanceBefore: {
            type: Number,
            required: true
        },

        balanceAfter: {
            type: Number,
            required: true
        },

        description: {
            type: String,
            trim: true
        },

        ad: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Ad',
            default: null
        },

        status: {
            type: String,
            enum: ['SUCCESS', 'FAILED'],
            default: 'SUCCESS'
        }
    },
    {
        timestamps: true
    }
);

const WalletTransaction = mongoose.model(
    'WalletTransaction',
    walletTransactionSchema
);

module.exports = WalletTransaction;
