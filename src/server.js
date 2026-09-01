const app = require('./app');
const connectDB = require('./config/db');
require('dotenv').config();

const PORT = process.env.PORT;
const start = async () => {

    try {
        await connectDB();

    } catch (err) {
        console.error("Database connection failed", err.message);
    };

    const server = app.listen(PORT, () => {
        console.log(`Server listen on port ${PORT}`)
    })
};

start();