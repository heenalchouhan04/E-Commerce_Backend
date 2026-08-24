const jwt = require("jsonwebtoken");
require ('dotenv').config();

const signAccessToken = (user) => 
    jwt.sign({sub: String (user._id), role: user.role }, process.env.ACCESS_TOKEN_SECRET, {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRY || '15m' 
    });

const signRefreshToken = (user) => 
    jwt.sign({sub: String (user._id), role: user.role }, process.env.REFRESH_TOKEN_SECRET, {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRY || '7d'
    });

const verifyAccessToken = (token) => 
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

const verifyRefreshToken = (token) => 
    jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

export const accessCookieOption = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    samSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    path: '/api/v1/auth',
    maxAge: 15 * 60 * 1000,
})

export const refreshCookieOption = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    samSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    path: '/api/v1/auth',
    maxAge: 7 * 24 * 60 * 1000,
})


module.exports = {
    signAccessToken,
    signRefreshToken,
    verifyAccessToken,
    verifyRefreshToken,
}