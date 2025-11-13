import express from "express";

const adminMiddleware = (req, res, next) => {
    const { user } = req;
    if (user.role !== 'admin') {
        return res.status(403).json({ sucess:false, message: 'Access denied for this User Role! Admin Rights Required' });
    }
    next();
};

export default adminMiddleware;