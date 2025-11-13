import express from "express";
import authMiddleware from "../middlewares/auth-middleware.js";
import adminMiddleware from "../middlewares/admin-middleware.js";

const router = express.Router();

// Admin dashboard route
router.get("/dashboard", authMiddleware, adminMiddleware , (req,res) => {
    const { user } = req;
    res.json({ sucess:true, message: `Welcome to Admin Dashboard, ${user.username}` , user  });
} );

export default router;