import prisma from "../utils/prisma.js";

export const createJobService = async ({type, payload}) => {
    const job = await prisma.job.create({
        data: {
            type,
            payload,
            status: "queued"
        }
    });

    return job;
};