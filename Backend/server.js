const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/corsRoutes');
const corsRoutes = require('./routes/corsRoutes');

const app = express();
connectDB();

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/cors', corsRoutes);

app.listen(5000, () => console.log('Server running on port 5000'));
