const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

const { connectDB } = require('./src/config/db');
const userRoutes = require('./routes/userRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const authRoutes = require('./routes/authRoutes');

app.use(cors());
app.use(express.json());

// Mock authenticated user for authorization checks
app.use((req, res, next) => {
  req.user = { role: 'viewer' };
  next();
});

app.get('/', (req, res) => {
  res.send('API Running');
});

app.use('/api', authRoutes);
app.use('/api', userRoutes);
app.use('/api', transactionRoutes);
app.use('/api', dashboardRoutes);

(async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`Finance backend listening on http://localhost:${port}`);
  });
})();

