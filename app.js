require('dotenv').config();
const express = require('express');
const { sequelize } = require('./src/models'); // only DB import
const userRoutes = require('./src/routes/users');
const taskRoutes = require('./src/routes/tasks');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);

// Health check
app.get('/', (req, res) => res.json({ message: 'API is running ✅' }));

// 404
app.use((req, res) => res.status(404).json({ message: 'Not Found' }));

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('✅ Database connected and models synced');
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  } catch (err) {
    console.error('❌ DB connection error:', err.message);
    process.exit(1);
  }
}

start();
