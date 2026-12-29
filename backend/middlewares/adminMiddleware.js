const admin = (req, res, next) => {
    if (req.customer && req.customer.role === 'ADMIN') {
        next();
    } else {
        return res.status(403).json({
            message: 'Access denied. Admin only.'
        });
    }
};

module.exports = admin;