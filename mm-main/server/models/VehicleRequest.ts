import mongoose from "mongoose";

const vehicleRequestSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    userEmail: {
      type: String,
      required: true,
    },
    vehicleNumber: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },
    status: {
      type: String,
      enum: ["pending", "scheduled", "rejected"],
      default: "pending",
    },
    requestedAt: {
      type: Date,
      default: () => new Date(),
    },
    approvedAt: {
      type: Date,
      default: null,
    },
    approvedBy: {
      type: String,
      default: null,
    },
    rejectionReason: {
      type: String,
      default: null,
    },
    notes: {
      type: String,
      default: null,
    },
  },
  { timestamps: true },
);

export const VehicleRequest = mongoose.model(
  "VehicleRequest",
  vehicleRequestSchema,
);
