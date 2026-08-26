import { createJobService } from '../services/job.service.js';

export const createJob = async(req, res) => {
    try{
        const { type, payload } = req.body;

        if (!type || !payload) {
            return res.status(400).json({ error: 'Type and payload are required' });
        }

        const job = await createJobService({ 
            type, 
            payload 
        });

        return res.status(201).json({
            message: 'Job created successfully',
            job
        });
    }catch (error) {
        console.error('Error creating job:', error);
        
        return res.status(500).json({ error: 'Failed to create job' });
    };
    
};