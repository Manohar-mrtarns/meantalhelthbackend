require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./utils/db');
const rateLimit = require('./middlewares/rateLimit');
const { errorHandler, notFound } = require('./middlewares/errorHandler');

const app = express();
connectDB();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(rateLimit); // basic rate limiting

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/mood', require('./routes/mood'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/meditation', require('./routes/meditation'));
app.use('/api/chatbot', require('./routes/chatbot'));
app.use('/api/forum', require('./routes/forum'));
app.use('/api/gamification', require('./routes/gamification'));
app.use('/api/emergency', require('./routes/emergency'));

// 404
app.use(notFound);
// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
