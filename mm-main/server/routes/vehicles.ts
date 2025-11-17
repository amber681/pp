import { RequestHandler } from "express";
import { Vehicle } from "../models/Vehicle";
import { ParkingSpace } from "../models/ParkingSpace";
import {
  VehiclesListResponse,
  ParkingStatusResponse,
  AddVehicleRequest,
  RemoveVehicleRequest,
} from "@shared/api";

export const getVehicles: RequestHandler = async (_req, res) => {
  try {
    const vehicles = await Vehicle.find().sort({ entryTime: -1 });
    const parkedVehicles = vehicles.filter((v) => v.status === "parked");

    const response: VehiclesListResponse = {
      vehicles: vehicles,
      totalVehicles: vehicles.length,
      parkedVehicles: parkedVehicles.length,
    };

    res.json(response);
  } catch (error) {
    console.error("Error fetching vehicles:", error);
    res.status(500).json({ error: "Failed to fetch vehicles" });
  }
};

export const getParkingStatus: RequestHandler = async (_req, res) => {
  try {
    let parkingSpace = await ParkingSpace.findOne();

    if (!parkingSpace) {
      parkingSpace = new ParkingSpace({ totalSpaces: 2000 });
      await parkingSpace.save();
    }

    const parkedVehicles = await Vehicle.countDocuments({ status: "parked" });
    const availableSpaces = Math.max(
      0,
      parkingSpace.totalSpaces - parkedVehicles,
    );

    const response: ParkingStatusResponse = {
      totalSpaces: parkingSpace.totalSpaces,
      availableSpaces: availableSpaces,
      occupiedSpaces: parkedVehicles,
      parkedVehicles: parkedVehicles,
    };

    res.json(response);
  } catch (error) {
    console.error("Error fetching parking status:", error);
    res.status(500).json({ error: "Failed to fetch parking status" });
  }
};

export const addVehicle: RequestHandler = async (req, res) => {
  try {
    const { vehicleNumber }: AddVehicleRequest = req.body;

    if (!vehicleNumber || typeof vehicleNumber !== "string") {
      return res
        .status(400)
        .json({ error: "Vehicle number is required and must be a string" });
    }

    const normalizedNumber = vehicleNumber.trim().toUpperCase();

    // Check if vehicle already exists and is parked
    const existingVehicle = await Vehicle.findOne({
      vehicleNumber: normalizedNumber,
      status: "parked",
    });

    if (existingVehicle) {
      return res.status(400).json({ error: "Vehicle is already parked" });
    }

    // Check if vehicle exists but exited, create new entry
    const vehicle = new Vehicle({
      vehicleNumber: normalizedNumber,
      status: "parked",
      entryTime: new Date(),
    });

    await vehicle.save();

    res.status(201).json({
      message: "Vehicle added successfully",
      vehicle,
    });
  } catch (error) {
    console.error("Error adding vehicle:", error);
    res.status(500).json({ error: "Failed to add vehicle" });
  }
};

export const removeVehicle: RequestHandler = async (req, res) => {
  try {
    const { vehicleNumber }: RemoveVehicleRequest = req.body;

    if (!vehicleNumber || typeof vehicleNumber !== "string") {
      return res
        .status(400)
        .json({ error: "Vehicle number is required and must be a string" });
    }

    const normalizedNumber = vehicleNumber.trim().toUpperCase();

    const vehicle = await Vehicle.findOneAndUpdate(
      {
        vehicleNumber: normalizedNumber,
        status: "parked",
      },
      {
        status: "exited",
        exitTime: new Date(),
      },
      { new: true },
    );

    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found or not parked" });
    }

    res.json({
      message: "Vehicle removed successfully",
      vehicle,
    });
  } catch (error) {
    console.error("Error removing vehicle:", error);
    res.status(500).json({ error: "Failed to remove vehicle" });
  }
};

export const updateParkingSpaces: RequestHandler = async (req, res) => {
  try {
    const { totalSpaces } = req.body;

    if (!totalSpaces || typeof totalSpaces !== "number" || totalSpaces < 1) {
      return res
        .status(400)
        .json({ error: "Valid total spaces number required" });
    }

    let parkingSpace = await ParkingSpace.findOne();

    if (!parkingSpace) {
      parkingSpace = new ParkingSpace({ totalSpaces });
    } else {
      parkingSpace.totalSpaces = totalSpaces;
      parkingSpace.lastUpdated = new Date();
    }

    await parkingSpace.save();

    res.json({
      message: "Parking spaces updated successfully",
      parkingSpace,
    });
  } catch (error) {
    console.error("Error updating parking spaces:", error);
    res.status(500).json({ error: "Failed to update parking spaces" });
  }
};
