
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const adRoutes = require('./routes/adRoutes');
const customerRoutes = require('./routes/customerRoutes');
const adminRoutes = require('./routes/adminRoutes');
const supportTicketRoutes = require('./routes/supportTicketRoutes');


app.use('/api/v1/ads', adRoutes);
app.use('/api/v1/customers', customerRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/support-tickets', supportTicketRoutes);

// app.use(express.json());

// Connect Database
connectDB();

// Test Route
app.get('/', (req, res) => {
    res.send('MDF Backend is Running!');
});

app.get('/api/health', (req, res) => {
    res.status(200).json({
        message: 'Backend is running'
    });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


// SEYED TOKEN aDMIN
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMWQwMmYyMDE1NDAyMGEzMzczMTVhNSIsImlhdCI6MTc5NzA2MzQ2MCwiZXhwIjoxNzk3NjY4MjYwfQ.PtdsCmdE1yZjG9F5nlhGaLZwTeMyf3UNICSI-KlCboE

// mY TOKEN 
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMWNmZjY0MzFlYzI2MGRmYzY3MzI1MCIsImlhdCI6MTc5NzA2MjU5OSwiZXhwIjoxNzk3NjY3Mzk5fQ.dgR3e9InJUAlBuVDekxB4bdkT8MvPegxKthUH-CrbAM