const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const userRoutes = require('./routes/userRoutes');

dotenv.config(); // Load env vars
connectDB();     // Connect to MongoDB

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Parse JSON body

// Routes
app.use('/api/tasks', taskRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

app.use('/api/users', userRoutes);  // ← ADD THIS LINE
app.use('/api/tasks', taskRoutes);