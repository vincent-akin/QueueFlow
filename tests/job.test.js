import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import app from "../src/app.js";

test("POST /api/jobs", async (t) => {

    await t.test("should create a new job", async () => {

        const response = await request(app)
            .post("/api/jobs")
            .send({
                type: "send_email",
                payload: {
                    to: "v@gmail.com"
                }
            });

        assert.equal(response.status, 201);
        assert.ok(response.body.job.id);
        assert.equal(response.body.job.type, "send_email");
        assert.equal(response.body.job.status, "queued");
    });

    const response = await request(app)
            .post("/api/jobs")
            .send({
                payload: {}
            });
        
        assert.equal(response.status, 400);

});