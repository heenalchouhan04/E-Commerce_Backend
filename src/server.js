const app = require("./app");
require("dotenv").config();
const connectDB = require("./config/db");


const start = async() => {
    try{
        await connectDB();
    }
    catch (err) {
        console.log("Database connection failed", err.message);
    }

    const server = app.listen(PORT, () => {
        console.log(`Server listen on port ${PORT}`)
    })
}

start();