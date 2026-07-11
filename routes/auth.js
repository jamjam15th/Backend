const { Router } = require("express");
const { body } = require('express-validator');
const authenticateJWT = require("../middlewares/authenticateJWT");
const { register } = require("../controllers/auth");
const { dashboard } = require("../controllers/auth");
const { login } = require("../controllers/auth");
const db = require('../models');
const User = db.User;
const router = Router();

const validateRegister = [
    body('firstName').isLength({ min: 1 }).notEmpty().withMessage('First name is required').trim(),

    body('lastName').isLength({ min: 1 }).notEmpty().withMessage('Last name is required').trim(),

    body('email')
        .isEmail().notEmpty().withMessage('Email is required').trim()
        .custom(async (value) => {
            const existingUser = await User.findOne({ where: { email: value } });
            if (existingUser) {
                throw new Error('User with this email already exists.');
            }
            return true;
        }),

    body('password')
        .trim()
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
        .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
        .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
        .matches(/\d/).withMessage('Password must contain at least one number')
        .matches(/\W/).withMessage('Password must contain at least one special character'),

    body('confirmPassword')
        .trim()
        .notEmpty().withMessage('Confirm password is required')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Passwords do not match');
            }
            return true;
        })
];


const validateLogin = [
    body('email').isEmail().notEmpty().withMessage('Email is required.').trim(),
    body('password').notEmpty().withMessage('Password is required.').trim(),
];

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.get('/dashboard', authenticateJWT, dashboard);

module.exports = router;