import { RequestHandler } from "express";
import { VehicleRequest } from "../models/VehicleRequest";
import { Vehicle } from "../models/Vehicle";
import { ParkingSpace } from "../models/ParkingSpace";
import {
  VehicleRequestListResponse,
  ApproveRequestRequest,
  RejectRequestRequest,
} from "@shared/api";

export const requestVehicle: RequestHandler = async (req, res) => {
  try {
    const { vehicleNumber, userId, userEmail } = req.body;

    if (!vehicleNumber || typeof vehicleNumber !== "string") {
      return res
        .status(400)
        .json({ error: "Vehicle number is required and must be a string" });
    }

    if (!userId || !userEmail) {
      return res.status(400).json({ error: "User ID and email are required" });
    }

    const normalizedNumber = vehicleNumber.trim().toUpperCase();

    // Check if vehicle already exists
    const existingVehicle = await Vehicle.findOne({
      vehicleNumber: normalizedNumber,
    });

    if (existingVehicle) {
      return res
        .status(400)
        .json({ error: "This vehicle is already in the system" });
    }

    // Check if there's already a pending/scheduled request for this vehicle
    const existingRequest = await VehicleRequest.findOne({
      vehicleNumber: normalizedNumber,
      status: { $in: ["pending", "scheduled"] },
    });

    if (existingRequest) {
      return res.status(400).json({
        error: "A request for this vehicle is already in process",
      });
    }

    // Get parking space info
    let parkingSpace = await ParkingSpace.findOne();
    if (!parkingSpace) {
      // Initialize with 2000 total parking spaces
      parkingSpace = new ParkingSpace({ totalSpaces: 2000 });
      await parkingSpace.save();
    }

    // Check available spaces
    const parkedVehicles = await Vehicle.countDocuments({ status: "parked" });
    const availableSpaces = parkingSpace.totalSpaces - parkedVehicles;

    let status = "pending";
    let approvedAt = null;

    // Auto-approve if space is available
    if (availableSpaces > 0) {
      status = "scheduled";
      approvedAt = new Date();

      // Also create the vehicle entry immediately
      const vehicle = new Vehicle({
        vehicleNumber: normalizedNumber,
        status: "parked",
        entryTime: new Date(),
      });
      await vehicle.save();
    }

    // Create the request
    const vehicleRequest = new VehicleRequest({
      userId,
      userEmail,
      vehicleNumber: normalizedNumber,
      status,
      approvedAt: status === "scheduled" ? approvedAt : null,
      approvedBy: status === "scheduled" ? "auto-approval" : null,
    });

    await vehicleRequest.save();

    res.status(201).json({
      message:
        status === "scheduled"
          ? "Vehicle parking approved and scheduled!"
          : "Vehicle request submitted for admin approval",
      request: vehicleRequest,
    });
  } catch (error) {
    console.error("Error requesting vehicle:", error);
    res.status(500).json({ error: "Failed to request vehicle" });
  }
};

export const getUserRequests: RequestHandler = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId || typeof userId !== "string") {
      return res.status(400).json({ error: "User ID is required" });
    }

    const requests = await VehicleRequest.find({ userId }).sort({
      requestedAt: -1,
    });

    const pendingRequests = requests.filter((r) => r.status === "pending");
    const scheduledRequests = requests.filter((r) => r.status === "scheduled");

    const response: VehicleRequestListResponse = {
      requests,
      totalRequests: requests.length,
      pendingRequests: pendingRequests.length,
      scheduledRequests: scheduledRequests.length,
    };

    res.json(response);
  } catch (error) {
    console.error("Error fetching user requests:", error);
    res.status(500).json({ error: "Failed to fetch vehicle requests" });
  }
};

export const getPendingRequests: RequestHandler = async (_req, res) => {
  try {
    const requests = await VehicleRequest.find({ status: "pending" }).sort({
      requestedAt: -1,
    });

    const response: VehicleRequestListResponse = {
      requests,
      totalRequests: requests.length,
      pendingRequests: requests.length,
      scheduledRequests: 0,
    };

    res.json(response);
  } catch (error) {
    console.error("Error fetching pending requests:", error);
    res.status(500).json({ error: "Failed to fetch pending requests" });
  }
};

export const approveRequest: RequestHandler = async (req, res) => {
  try {
    const { requestId, notes }: ApproveRequestRequest = req.body;

    if (!requestId) {
      return res.status(400).json({ error: "Request ID is required" });
    }

    const vehicleRequest = await VehicleRequest.findById(requestId);

    if (!vehicleRequest) {
      return res.status(404).json({ error: "Request not found" });
    }

    if (vehicleRequest.status !== "pending") {
      return res.status(400).json({
        error: `Cannot approve a request with status: ${vehicleRequest.status}`,
      });
    }

    // Check if vehicle already parked
    const existingVehicle = await Vehicle.findOne({
      vehicleNumber: vehicleRequest.vehicleNumber,
    });

    if (!existingVehicle) {
      // Create vehicle entry
      const vehicle = new Vehicle({
        vehicleNumber: vehicleRequest.vehicleNumber,
        status: "parked",
        entryTime: new Date(),
      });
      await vehicle.save();
    }

    // Update request
    vehicleRequest.status = "scheduled";
    vehicleRequest.approvedAt = new Date();
    vehicleRequest.approvedBy = "admin";
    vehicleRequest.notes = notes || null;
    await vehicleRequest.save();

    res.json({
      message: "Request approved successfully",
      request: vehicleRequest,
    });
  } catch (error) {
    console.error("Error approving request:", error);
    res.status(500).json({ error: "Failed to approve request" });
  }
};

export const rejectRequest: RequestHandler = async (req, res) => {
  try {
    const { requestId, reason }: RejectRequestRequest = req.body;

    if (!requestId || !reason) {
      return res
        .status(400)
        .json({ error: "Request ID and rejection reason are required" });
    }

    const vehicleRequest = await VehicleRequest.findById(requestId);

    if (!vehicleRequest) {
      return res.status(404).json({ error: "Request not found" });
    }

    if (vehicleRequest.status !== "pending") {
      return res.status(400).json({
        error: `Cannot reject a request with status: ${vehicleRequest.status}`,
      });
    }

    // Update request
    vehicleRequest.status = "rejected";
    vehicleRequest.rejectionReason = reason;
    await vehicleRequest.save();

    res.json({
      message: "Request rejected successfully",
      request: vehicleRequest,
    });
  } catch (error) {
    console.error("Error rejecting request:", error);
    res.status(500).json({ error: "Failed to reject request" });
  }
};
