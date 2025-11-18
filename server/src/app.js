const express = require("express");
const cors = require("cors");
const imageRoutes = require("./routes/imageRoutes");

const app = express();

const allowedOrigins = [
    'http://localhost:5173'
];

app.use(cors({
    //   origin: allowedOrigins, 
    origin: function (origin, callback) {
        // allow requests with no origin (like mobile apps, curl, Postman)
        if (!origin) return callback(null, true);

        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: ['GET', 'POST', 'DELETE'],
}));

app.use(express.json());

// root route
app.get('/', (req, res) => {
    res.send('Server is up!');
});

// Health check middleware
app.use('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: "Server is healthy",
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// Route for image
app.use("/images", imageRoutes);

module.exports = app;
