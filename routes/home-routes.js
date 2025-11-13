import express from "express";
import authMiddleware from "../middlewares/auth-middleware.js";

const router = express.Router();

// User dashboard route
router.get("/dashboard",authMiddleware , (req,res) => {
    const { user } = req;
    // if (user.role !== 'user') {
    //     return res.status(403).json({ sucess:false, message: 'Access denied' });
    // }
    res.json({ sucess:true, message: `Welcome to User Dashboard, ${user.username}` , user  });
} );

export default router;
