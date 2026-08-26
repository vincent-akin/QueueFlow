import express from 'express';
import jobRoutes from './routes/job.routes.js';

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
    res.json({
        status: 'ok',
        message: 'QueueFlow is running'
    });
});

app.use('/api', jobRoutes);

export default app;