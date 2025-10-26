const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const userrouter = require('./Routes/userRoutes.js');
const webhookRoutes = require("./Routes/webhookRoutes");
const eventRoutes = require("./Routes/eventRoutes");
require('dotenv').config();

const app = express();

// Middleware
app.use(cookieParser())
app.use(cors({
    methods:["POST","GET","PUT","DELETE"],
    url:"http://localhost:5173",
    credentials:true
}));
app.use(express.json());


// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/myapp', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.log('MongoDB connection error:', err));

// Basic route
app.get('/', (req, res) => {
    res.send('Server is running');
});
app.use("/api/auth",userrouter)
app.use("/api/webhooks", webhookRoutes);
app.use("/api/events", eventRoutes);
// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});