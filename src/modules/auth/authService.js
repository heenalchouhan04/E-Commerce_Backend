const apiError = require("../../utils/apiError");
const hashPassword = require("../../utils//password");
const userModel = require("../../models/user.model");

const registerService = async (data) => {
    console.log(data, "boddy data");
    const {name, email,password} = data;

    const isExist = await userModel.findOne({email});
    if(isExist){
        return apiError(409, "User already exist");
    };

    const hash = hashPassword (password);

    const userData = {
        name,
        email,
        password: hash,
        role: role,
    }

    const user = await userModel.create(userData);
    
    return {user}
};

const loginService = async (data) => {
    const {email, password} = data;

    const isUser = await userModel.findOne({email});
    if(!isUser) {
        throw apiError(BAD_REQUEST, "Incorrect credentials");
    };

    const isPasswordCorrect = hashPassword(password, isUser.password);

    if(!isPasswordCorrect){
        throw apiError(BAD_REQUEST, "Incorrect credentials");
    }

    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    return {user: isUser}
};

const logoutService = async () => {

};