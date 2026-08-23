## Project: **QueueFlow — Job & Background Processing Platform**

Think of a simplified version of something like a backend service that allows applications to submit jobs and process them asynchronously.

For example:

```text
Client
   ↓
POST /jobs
   ↓
QueueFlow API
   ↓
Redis Queue
   ↓
Worker
   ↓
Process Job
   ↓
Database
   ↓
Client checks status
```

A user could submit:

```json
{
  "type": "send_email",
  "payload": {
    "to": "user@example.com",
    "subject": "Welcome"
  }
}
```

The API responds immediately:

```json
{
  "jobId": "job_82736",
  "status": "queued"
}
```

Meanwhile, a worker processes it in the background.

That's already teaching us **real backend engineering**.

---

# But here's the important part

We're going to deliberately use this project to learn the "core programming" concepts.

Not:

> "Today we're going to learn arrays 🤓"

Instead:

> "We need to process 10,000 jobs. How should we store them?"

And **then** we learn the relevant data structure.

---

## The roadmap

### Phase 1 — Build the basic engine

We'll create:

```text
queueflow/
│
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── models/
│   ├── workers/
│   ├── queues/
│   ├── middleware/
│   ├── utils/
│   └── app.js
│
├── tests/
├── docker-compose.yml
├── package.json
└── README.md
```

We'll build:

- REST API
- authentication
- job creation
- job status
- job processing
- retries
- failed jobs
- logging
- validation
- rate limiting
- database persistence

---

# Phase 2 — Core programming sneaks in

### Problem: We need to find jobs efficiently.

We'll encounter:

**Arrays → Objects → Maps → Sets**

Instead of me giving you definitions, I'll give you an actual problem.

For example:

> We have 100,000 jobs. Find all jobs belonging to user `123`.

You try it.

Then we'll examine:

```js
jobs.filter(...)
```

versus:

```js
Map;
```

and discuss why one approach may be better.

That's how you'll actually **feel** the concept.

---

# Phase 3 — Algorithms

Suppose QueueFlow has:

```text
10,000 pending jobs
```

and we need to select jobs according to:

```text
priority
createdAt
retry count
```

Now we have a reason to learn:

- sorting
- searching
- priority queues
- Big O
- heaps

We'll actually implement them.

---

# Phase 4 — Async programming

This is especially important for you.

We'll deliberately create situations where you have:

```js
await databaseOperation();
await externalApi();
await sendEmail();
```

Then we'll ask:

> Why is this not necessarily blocking the entire Node process?

We'll investigate:

```text
Call Stack
     ↓
Event Loop
     ↓
Microtask Queue
     ↓
Callback Queue
     ↓
I/O
```

Not because it's theory.

Because **our application breaks if we misunderstand it.**

---

# Phase 5 — Concurrency

Now we'll make things interesting.

Imagine:

```text
Worker 1
Worker 2
Worker 3
Worker 4
```

all processing jobs.

Suddenly we have problems:

```text
Race conditions
Duplicate processing
Locks
Atomic operations
Idempotency
Concurrency
```

Those are **real backend problems**.

---

# Phase 6 — Production

Then we'll deploy the thing.

Something like:

```text
                 ┌──────────────┐
                 │   Client     │
                 └──────┬───────┘
                        │
                        ▼
                ┌──────────────┐
                │   API        │
                │ Node/Express │
                └──────┬───────┘
                       │
            ┌──────────┴──────────┐
            ▼                     ▼
       PostgreSQL               Redis
            │                     │
            │                     ▼
            │                  Workers
            │                     │
            └──────────┬──────────┘
                       ▼
                    Results
```

And we'll deploy it.

---

# Technologies

Since you're already familiar with Node.js, I'd use:

**Backend**

- Node.js
- Express
- TypeScript eventually

**Database**

- PostgreSQL

**Queue**

- Redis

**ORM**

- Prisma

**Authentication**

- JWT

**Testing**

- Jest/Vitest
- Supertest

**Infrastructure**

- Docker
- Docker Compose

**Deployment**

- Railway/Render initially
- GitHub

And later:

- AWS
- CI/CD
- monitoring
- load testing

---

# And I'll make you code.

This is important.

I don't want you watching me build it.

Our workflow will be:

**I give you a problem → you attempt it → I review it → we improve it → then I explain the underlying concept.**

Sometimes I'll deliberately **not give you the answer immediately**.

For example:

> **Challenge:**
> QueueFlow receives a job. We need to prevent the same job from being processed twice if the worker crashes immediately after processing it. Design a solution.

You think.

You try.

Then we discuss **idempotency**.

That concept will stick much better than a two-hour lecture.

---
