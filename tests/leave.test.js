const request = require("supertest");
const express = require("express");
const mongoose = require("mongoose");
const leaveRouter = require("../routers/leaveRoutes");
const Leave = require("../models/Leave");

const app = express();
app.use(express.json());
app.use("/leaves", leaveRouter);

// Setup and teardown
beforeAll(async () => {
  await mongoose.connect(
    "mongodb://127.0.0.1:27017/leave_test", // use local DB for old node
    { useNewUrlParser: true, useUnifiedTopology: true }
  );
});

afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.connection.close();
});

// Tests
describe("Leave API Tests", () => {
  let leaveId;

  it("should create a leave", async () => {
    const res = await request(app)
      .post("/leaves")
      .send({
        employeeName: "John Doe",
        startDate: "2025-10-01",
        endDate: "2025-10-05",
        reason: "Medical leave",
        status: "Pending",
      });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("_id");
    leaveId = res.body._id;
  });

  it("should get all leaves", async () => {
    const res = await request(app).get("/leaves");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should update a leave", async () => {
    const res = await request(app)
      .put("/leaves/" + leaveId)
      .send({ status: "Approved" });
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("Approved");
  });

  it("should return 400 for invalid leave id", async () => {
    const res = await request(app)
      .put("/leaves/123456")
      .send({ status: "Rejected" });
    expect(res.statusCode).toBe(400);
  });

  it("should delete a leave", async () => {
    const res = await request(app).delete("/leaves/" + leaveId);
    expect(res.statusCode).toBe(200);
  });

  it("should return 404 for non-existing leave", async () => {
    const res = await request(app).delete("/leaves/" + leaveId);
    expect(res.statusCode).toBe(404);
  });

  it("should fail to create leave with missing fields", async () => {
    const res = await request(app)
      .post("/leaves")
      .send({ employeeName: "Alice" });
    expect(res.statusCode).toBe(400);
  });

  it("should create leave even with string dates", async () => {
    const res = await request(app)
      .post("/leaves")
      .send({
        employeeName: "Bob",
        startDate: "invalid-date",
        endDate: "invalid-date",
        reason: "Test",
        status: "Pending",
      });
    expect(res.statusCode).toBe(201);
  });

  it("should have createdAt and updatedAt fields", async () => {
    const leave = await Leave.findOne({ employeeName: "Bob" });
    expect(leave.createdAt).toBeDefined();
    expect(leave.updatedAt).toBeDefined();
  });
});
