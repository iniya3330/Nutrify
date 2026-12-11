
require('dotenv').config();

const app = require('./app');
const connectdb = require('./config/db');

const startServer = async () => {
    try {
        await connectdb();

        const port = process.env.port || 3000;

        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });

    } catch (err) {
        console.log("Database connection failed:", err);
    }
};



startServer();
