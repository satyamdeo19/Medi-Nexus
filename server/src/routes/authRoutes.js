import express from 'express';
import { register, login, logout, googleCallback } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);

// Google Auth
router.get('/google', (req, res) => {
    // Redirect to Google Consent
    const redirectUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.GOOGLE_CLIENT_ID}&redirect_uri=${process.env.GOOGLE_CALLBACK_URL}&response_type=code&scope=profile email&access_type=offline&prompt=consent`;
    res.redirect(redirectUrl);
});

router.get('/google/callback', googleCallback);

// Example protected route for testing
router.get('/me', protect, (req, res) => {
    res.json(req.user);
});

export default router;
