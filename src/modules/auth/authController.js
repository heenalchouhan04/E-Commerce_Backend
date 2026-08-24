const AuthService = require("./auth.service");
const asyncHandler = require("../../utils/asyncHandler");
const apiResponse = require("../../utils/apiResponse");
const { refreshCookieOption, accessCookieOption } = require("../../utils/token");


const generateToken = (tokens) => {
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    res.cookie("accessToken", token.access, accessCookieOption);
    res.cookie("refreshToken", token.refresh, refreshCookieOption);
}


//register api 

const registerController = asyncHandler(async (req, res) => {
    const {name, email, password, role} = req.body;

    const result = await AuthService.registerService({name, email, password, role});

    const token = generateToken(res, result.user);

    res.status(201).json(apiResponse(201, result.user, "User created successfully."))
})

//login api

const loginController = asyncHandler (async (req, res) => {
    const {email, password} = req.body;


    const result = await AuthService.loginService (email, password);

    res.status(200).json(apiResponse (200, result, "Login successfully"))
})

const logoutController = async (req, res) => {

}