import express from 'express';
import cors from 'cors';
import connectDB from './src/config/db.js'; // Note .js extension
import userRoutes from './src/routes/users.js'; // Note .js extension

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

export default app; // Use export default