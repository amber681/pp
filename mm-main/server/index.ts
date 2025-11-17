import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { handleDemo } from "./routes/demo";
import {
  getVehicles,
  getParkingStatus,
  addVehicle,
  removeVehicle,
  updateParkingSpaces,
} from "./routes/vehicles";
import {
  requestVehicle,
  getUserRequests,
  getPendingRequests,
  approveRequest,
  rejectRequest,
} from "./routes/vehicle-requests";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/parking-system";

let mongoConnected = false;

async function connectMongoDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    mongoConnected = true;
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.warn("MongoDB connection failed:", error);
    mongoConnected = false;
  }
}

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Connect to MongoDB
  connectMongoDB();

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping, mongoConnected });
  });

  app.get("/api/demo", handleDemo);

  // Vehicle management routes
  app.get("/api/vehicles", getVehicles);
  app.get("/api/parking-status", getParkingStatus);
  app.post("/api/vehicles/add", addVehicle);
  app.post("/api/vehicles/remove", removeVehicle);
  app.put("/api/parking-spaces", updateParkingSpaces);

  // Vehicle request routes (new system)
  app.post("/api/vehicle-requests/request", requestVehicle);
  app.get("/api/vehicle-requests/user", getUserRequests);
  app.get("/api/vehicle-requests/pending", getPendingRequests);
  app.post("/api/vehicle-requests/approve", approveRequest);
  app.post("/api/vehicle-requests/reject", rejectRequest);

  return app;
}
