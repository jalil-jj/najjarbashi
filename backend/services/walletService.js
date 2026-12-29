
const Customer = require('../models/Customer');
const WalletTransaction = require('../models/WalletTransaction');

const {
    AD_PRICING,
    FREE_AD_LIMIT,
    MIN_WALLET_CHARGE
} = require('../config/adPricing');

// شارژ کیف پول
// در آینده فقط پس از تأیید پرداخت از درگاه بانکی فراخوانی شود.
const chargeWallet = async (customerId, amount, session) => {
    if (!Number.isInteger(amount) || amount < MIN_WALLET_CHARGE) {
        throw new Error(
            `حداقل مبلغ شارژ کیف پول ${MIN_WALLET_CHARGE} تومان است`
        );
    }

    if (!session) {
        throw new Error('تراکنش دیتابیس الزامی است');
    }

    const customer = await Customer.findById(customerId).session(session);

    if (!customer) {
        throw new Error('کاربر پیدا نشد');
    }

    const balanceBefore = customer.wallet.balance;

    customer.wallet.balance += amount;

    await customer.save({ session });

    await WalletTransaction.create(
        [{
            customer: customerId,
            type: 'CHARGE',
            amount,
            balanceBefore,
            balanceAfter: customer.wallet.balance,
            description: 'شارژ کیف پول'
        }],
        { session }
    );

    return customer.wallet.balance;
};

// محاسبه هزینه آگهی
const calculateAdFee = async (customerId, category, session) => {
    if (!session) {
        throw new Error('تراکنش دیتابیس الزامی است');
    }

    const customer = await Customer.findById(customerId).session(session);

    if (!customer) {
        throw new Error('کاربر پیدا نشد');
    }

    // بررسی سهمیه سه آگهی رایگان
    if (customer.freeAdsUsed < FREE_AD_LIMIT) {
        return 0;
    }

    const fee = AD_PRICING[category];

    if (fee === undefined) {
        throw new Error('دسته‌بندی آگهی معتبر نیست');
    }

    return fee;
};

module.exports = {
    chargeWallet,
    calculateAdFee
};
